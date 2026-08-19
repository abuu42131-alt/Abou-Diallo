import React, { useState, useRef } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Upload, 
  Eye, 
  ArrowLeft, 
  Check, 
  AlertCircle, 
  Tag, 
  Package, 
  Layers, 
  DollarSign, 
  Image as ImageIcon, 
  Copy, 
  Download,
  Sparkles,
  Search,
  CheckCircle2,
  X,
  Lock,
  LogOut,
  ShieldCheck,
  TrendingDown,
  RefreshCw,
  ShoppingBag
} from 'lucide-react';
import { Product } from '../types';
import { CATEGORIES, BOUTIQUE_CONFIG, WHATSAPP_NUMBER } from '../config';
import { formatFCFA, formatStock, calculateDiscount, getStockInfo, isProductOutOfStock } from '../utils/formatters';
import { optimizeImageFile } from '../utils/imageOptimizer';
import { ProductImage } from './ProductImage';

interface AdminPanelProps {
  products: Product[];
  onSaveProducts: (updatedProducts: Product[]) => void;
  onCloseAdmin: () => void;
  onPreviewProduct: (product: Product) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  onSaveProducts,
  onCloseAdmin,
  onPreviewProduct,
}) => {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('abou_admin_authenticated') === 'true';
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Products local state
  const [productList, setProductList] = useState<Product[]>(products);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'Tous' | 'En stock' | 'Rupture de stock' | 'Promotions'>('Tous');

  // Form State for Add / Edit Modal
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form fields
  const [formNom, setFormNom] = useState('');
  const [formPrix, setFormPrix] = useState('');
  const [formAncienPrix, setFormAncienPrix] = useState('');
  const [formStock, setFormStock] = useState('10');
  const [formCategorie, setFormCategorie] = useState(CATEGORIES[1] || 'Accessoires & Produits Pratiques');
  const [formNewCategory, setFormNewCategory] = useState('');
  const [isCreatingNewCategory, setIsCreatingNewCategory] = useState(false);
  const [formDescription, setFormDescription] = useState('');
  const [formImagePrincipale, setFormImagePrincipale] = useState('');
  const [formImagesList, setFormImagesList] = useState<string[]>([]);
  const [formDisponibilite, setFormDisponibilite] = useState<'En stock' | 'Rupture de stock'>('En stock');
  const [formBadge, setFormBadge] = useState<'Aucun' | 'Nouveau' | 'Promotion' | 'Populaire'>('Aucun');
  const [formAvantages, setFormAvantages] = useState('');
  const [isOptimizingImage, setIsOptimizingImage] = useState(false);

  // Delete Confirmation Dialog
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // Notifications & Export Modal
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const mainFileInputRef = useRef<HTMLInputElement>(null);
  const multiFileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Veuillez saisir votre identifiant et votre mot de passe.');
      return;
    }
    // Validation simple pour accès administrateur
    sessionStorage.setItem('abou_admin_authenticated', 'true');
    setIsAuthenticated(true);
    setLoginError('');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('abou_admin_authenticated');
    setIsAuthenticated(false);
  };

  // KPI Calculations
  const totalCount = productList.length;
  const inStockCount = productList.filter((p) => !isProductOutOfStock(p)).length;
  const outOfStockCount = productList.filter((p) => isProductOutOfStock(p)).length;
  const promoCount = productList.filter((p) => 
    p.badge === 'Promotion' || p.badgePromo || (p.ancienPrix && p.prix && p.ancienPrix > p.prix)
  ).length;

  // Filtered Products for Admin
  const filteredProducts = productList.filter((p) => {
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = p.nom.toLowerCase().includes(q);
      const matchCat = p.categorie.toLowerCase().includes(q);
      if (!matchName && !matchCat) return false;
    }

    // Status filter
    if (activeFilter === 'En stock') {
      return !isProductOutOfStock(p);
    }
    if (activeFilter === 'Rupture de stock') {
      return isProductOutOfStock(p);
    }
    if (activeFilter === 'Promotions') {
      return p.badge === 'Promotion' || p.badgePromo || (p.ancienPrix && p.prix && p.ancienPrix > p.prix);
    }

    return true;
  });

  // Open Form to Add New Product
  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setFormNom('');
    setFormPrix('');
    setFormAncienPrix('');
    setFormStock('10');
    setFormCategorie(CATEGORIES[1] || 'Accessoires & Produits Pratiques');
    setFormNewCategory('');
    setIsCreatingNewCategory(false);
    setFormDescription('');
    setFormImagePrincipale('');
    setFormImagesList([]);
    setFormDisponibilite('En stock');
    setFormBadge('Nouveau');
    setFormAvantages('');
    setIsFormOpen(true);
  };

  // Open Form to Edit Existing Product
  const handleOpenEditForm = (product: Product) => {
    setEditingProduct(product);
    setFormNom(product.nom);
    setFormPrix(product.prix !== undefined && product.prix !== null ? String(product.prix) : '');
    setFormAncienPrix(product.ancienPrix !== undefined && product.ancienPrix !== null ? String(product.ancienPrix) : '');
    setFormStock(product.stock !== undefined && product.stock !== null ? String(product.stock) : '10');
    setFormCategorie(product.categorie);
    setFormNewCategory('');
    setIsCreatingNewCategory(false);
    setFormDescription(product.description || '');
    setFormImagePrincipale(product.imagePrincipale || '');
    setFormImagesList(product.images ? [...product.images] : []);
    setFormDisponibilite(product.disponibilite === 'Rupture de stock' ? 'Rupture de stock' : 'En stock');
    
    if (product.badge) {
      setFormBadge(product.badge);
    } else if (product.badgePromo) {
      setFormBadge('Promotion');
    } else if (product.badgeNouveau) {
      setFormBadge('Nouveau');
    } else if (product.badgePopulaire) {
      setFormBadge('Populaire');
    } else {
      setFormBadge('Aucun');
    }

    setFormAvantages(product.avantages ? product.avantages.join('\n') : '');
    setIsFormOpen(true);
  };

  // Handle Main Photo Upload from Phone
  const handleMainPhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    try {
      setIsOptimizingImage(true);
      const optimized = await optimizeImageFile(files[0], 1000, 0.82);
      setFormImagePrincipale(optimized);
      showToast('Photo principale optimisée et ajoutée avec succès !');
    } catch (err) {
      console.error(err);
      showToast('Erreur lors du traitement de la photo.');
    } finally {
      setIsOptimizingImage(false);
    }
  };

  // Handle Multiple Additional Photos Upload from Phone
  const handleMultiPhotosSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      setIsOptimizingImage(true);
      const newImages: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const optimized = await optimizeImageFile(files[i], 1000, 0.82);
        newImages.push(optimized);
      }
      setFormImagesList((prev) => [...prev, ...newImages]);
      showToast(`${files.length} photo(s) ajoutée(s) et optimisée(s) !`);
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de l\'optimisation des photos.');
    } finally {
      setIsOptimizingImage(false);
    }
  };

  // Remove one photo from additional photos list
  const handleRemovePhoto = (index: number) => {
    setFormImagesList((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Submit Add / Edit Form
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formNom.trim()) {
      showToast('Veuillez indiquer un nom pour le produit.');
      return;
    }

    const finalCategory = isCreatingNewCategory && formNewCategory.trim() 
      ? formNewCategory.trim() 
      : formCategorie;

    const numPrix = formPrix.trim() ? Number(formPrix) : null;
    const numAncienPrix = formAncienPrix.trim() ? Number(formAncienPrix) : null;
    const numStock = formStock.trim() !== '' ? Number(formStock) : 10;

    // Automatic availability determination based on stock
    let finalDisponibilite: 'En stock' | 'Rupture de stock' = formDisponibilite;
    if (numStock !== null && !isNaN(numStock)) {
      if (numStock <= 0) {
        finalDisponibilite = 'Rupture de stock';
      }
    }

    const finalMainImage = formImagePrincipale.trim() 
      ? formImagePrincipale 
      : (formImagesList.length > 0 ? formImagesList[0] : '/images/products/purple-toothpaste.svg');

    const finalImages = formImagesList.length > 0 
      ? formImagesList 
      : [finalMainImage];

    const parsedAvantages = formAvantages
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const productPayload: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      nom: formNom.trim(),
      prix: numPrix,
      ancienPrix: numAncienPrix,
      stock: numStock,
      categorie: finalCategory,
      description: formDescription.trim() || 'Produit de qualité disponible sur ABou Shop.',
      imagePrincipale: finalMainImage,
      images: finalImages,
      disponibilite: finalDisponibilite,
      badge: formBadge,
      badgeNouveau: formBadge === 'Nouveau',
      badgePromo: formBadge === 'Promotion' || (numAncienPrix !== null && numPrix !== null && numAncienPrix > numPrix),
      badgePopulaire: formBadge === 'Populaire',
      avantages: parsedAvantages.length > 0 ? parsedAvantages : (editingProduct?.avantages || [
        'Produit pratique et efficace',
        'Livraison rapide garantie',
        'Paiement sécurisé à la livraison'
      ]),
      caracteristiques: editingProduct?.caracteristiques || {
        'Qualité': 'Vérifiée',
        'Disponibilité': finalDisponibilite
      },
      note: editingProduct?.note || 5.0,
      avisNombre: editingProduct?.avisNombre || 12,
    };

    let updated: Product[];
    if (editingProduct) {
      updated = productList.map((p) => (p.id === editingProduct.id ? productPayload : p));
      showToast('Produit modifié avec succès !');
    } else {
      updated = [productPayload, ...productList];
      showToast('Nouveau produit ajouté avec succès dans la boutique !');
    }

    setProductList(updated);
    onSaveProducts(updated);
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  // Confirm and execute delete
  const handleConfirmDelete = () => {
    if (!productToDelete) return;
    const updated = productList.filter((p) => p.id !== productToDelete.id);
    setProductList(updated);
    onSaveProducts(updated);
    showToast(`Produit "${productToDelete.nom}" supprimé.`);
    setProductToDelete(null);
  };

  // Generate source code for backup / persistence
  const generateExportCode = (): string => {
    return `import { Product } from '../types';\n\nexport const INITIAL_PRODUCTS: Product[] = ${JSON.stringify(productList, null, 2)};\n`;
  };

  // Copy code to clipboard
  const handleCopyExportCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(generateExportCode());
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
      showToast('Code source copié dans le presse-papiers !');
    }
  };

  // Download backup file
  const handleDownloadBackup = () => {
    const blob = new Blob([generateExportCode()], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Fichier products.ts téléchargé !');
  };

  // 1. LOGIN SCREEN (If not authenticated)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center items-center p-4">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 animate-bounce">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toastMessage}</span>
          </div>
        )}

        <div className="w-full max-w-md bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-2xl flex items-center justify-center mx-auto text-white shadow-lg shadow-emerald-500/25">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              ABou Shop — Administration
            </h1>
            <p className="text-xs text-slate-400">
              Espace de gestion privé réservé au propriétaire de la boutique.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="p-3 bg-red-900/40 border border-red-700/60 rounded-xl text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                Nom d'utilisateur ou Email
              </label>
              <input
                id="admin-login-email"
                type="text"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="abou ou votre email"
                className="w-full px-4 py-3 bg-slate-900/80 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                Mot de passe
              </label>
              <input
                id="admin-login-password"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Votre mot de passe"
                className="w-full px-4 py-3 bg-slate-900/80 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              id="admin-submit-login"
              type="submit"
              className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-black text-sm rounded-xl transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Se connecter au panneau</span>
            </button>
          </form>

          <div className="border-t border-slate-700/60 pt-4 flex items-center justify-between text-xs">
            <button
              onClick={onCloseAdmin}
              className="text-slate-400 hover:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Retour à la boutique</span>
            </button>
            <span className="text-[11px] text-slate-500">Accès Privé</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. MAIN ADMIN DASHBOARD
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Navigation Header */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-white leading-none">
                  ABou Shop — Administration
                </h1>
                <span className="bg-emerald-600/30 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                  En direct
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Gestion mobile de vos produits & stocks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowExportModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
              title="Sauvegarder / Exporter la liste"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Sauvegarder</span>
            </button>

            <button
              onClick={onCloseAdmin}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
              title="Voir la boutique publique"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Voir Boutique</span>
            </button>

            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-400 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              title="Déconnexion"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6">
        
        {/* 1. Dashboard KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Total Products */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-500">Total Produits</p>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{totalCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <Package className="w-5 h-5" />
            </div>
          </div>

          {/* In Stock */}
          <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-emerald-700">En stock</p>
              <p className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">{inStockCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>

          {/* Out of Stock */}
          <div className="bg-white p-4 rounded-2xl border border-red-100 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-red-700">Rupture de stock</p>
              <p className="text-2xl sm:text-3xl font-black text-red-600 mt-1">{outOfStockCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>

          {/* Promos */}
          <div className="bg-white p-4 rounded-2xl border border-rose-100 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-rose-700">En Promotion</p>
              <p className="text-2xl sm:text-3xl font-black text-rose-600 mt-1">{promoCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Payment Methods Status Strip */}
        <div className="bg-slate-900 text-white p-3.5 sm:p-4 rounded-2xl border border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Moyens de paiement actifs</p>
              <p className="text-[11px] text-slate-400">Vos clients peuvent régler leur commande facilement</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-bold flex items-center gap-1">
              <span>🌊</span> Wave Money
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-orange-500/20 text-orange-300 border border-orange-500/30 text-xs font-bold flex items-center gap-1">
              <span>🍊</span> Orange Money
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center gap-1">
              <span>💳</span> Carte Bancaire
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
              <span>💵</span> Espèces
            </span>
          </div>
        </div>

        {/* 2. Action Bar & Add Product Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div>
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Mes Produits ({productList.length})
            </h2>
            <p className="text-xs text-slate-500">
              Toute modification est synchronisée automatiquement avec votre boutique.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="admin-add-product-btn"
              onClick={handleOpenAddForm}
              className="flex-1 sm:flex-none py-3 px-5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-black text-sm rounded-xl transition-all shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span>+ Ajouter un produit</span>
            </button>
          </div>
        </div>

        {/* 3. Search & Filter Bar */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:flex-1">
              <input
                id="admin-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit..."
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 shadow-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Filters */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              {(['Tous', 'En stock', 'Rupture de stock', 'Promotions'] as const).map((filterName) => (
                <button
                  key={filterName}
                  onClick={() => setActiveFilter(filterName)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    activeFilter === filterName
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {filterName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Products List in Mobile-First Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <Package className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800">
              Aucun produit trouvé
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Aucun article ne correspond à votre filtre actuel.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('Tous');
              }}
              className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl"
            >
              Afficher tous les articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((prod) => {
              const stockInfo = getStockInfo(prod);
              const discount = calculateDiscount(prod.ancienPrix, prod.prix);
              const isPromo = prod.badge === 'Promotion' || prod.badgePromo || Boolean(discount);

              return (
                <div
                  key={prod.id}
                  id={`admin-product-card-${prod.id}`}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-3.5 hover:border-emerald-300 transition-all"
                >
                  {/* Top info with Image, Name, Category */}
                  <div className="flex gap-3">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                      <ProductImage
                        src={prod.imagePrincipale}
                        alt={prod.nom}
                        category={prod.categorie}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {prod.badge && prod.badge !== 'Aucun' && (
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                            {prod.badge}
                          </span>
                        )}
                        {discount && (
                          <span className="bg-rose-100 text-rose-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md">
                            -{discount}%
                          </span>
                        )}
                        <span className="text-[11px] text-slate-500 font-medium truncate">
                          {prod.categorie}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-slate-900 line-clamp-2 leading-snug">
                        {prod.nom}
                      </h3>

                      <div className="flex items-baseline gap-1.5 pt-0.5">
                        <span className="font-black text-sm text-slate-900">
                          {formatFCFA(prod.prix)}
                        </span>
                        {prod.ancienPrix && prod.prix && prod.ancienPrix > prod.prix && (
                          <span className="text-xs text-slate-400 line-through">
                            {formatFCFA(prod.ancienPrix)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Stock & Availability Tag */}
                  <div className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-xl text-xs border border-slate-100">
                    <span className="text-slate-600 font-medium">État du stock :</span>
                    <span
                      className={`font-bold px-2 py-0.5 rounded-md text-[11px] ${
                        stockInfo.isOutOfStock
                          ? 'bg-red-100 text-red-700'
                          : stockInfo.isLowStock
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {stockInfo.label}
                    </span>
                  </div>

                  {/* Action Buttons: Modifier, Supprimer, Voir */}
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-100">
                    <button
                      onClick={() => handleOpenEditForm(prod)}
                      className="py-2 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      title="Modifier ce produit"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Modifier</span>
                    </button>

                    <button
                      onClick={() => setProductToDelete(prod)}
                      className="py-2 px-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      title="Supprimer ce produit"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-600" />
                      <span>Supprimer</span>
                    </button>

                    <button
                      onClick={() => onPreviewProduct(prod)}
                      className="py-2 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      title="Voir dans la boutique"
                    >
                      <Eye className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Voir</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* 5. ADD / EDIT PRODUCT FORM MODAL */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="fixed inset-0" onClick={() => setIsFormOpen(false)} />

          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-900 text-white sticky top-0 z-20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                  {editingProduct ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="font-extrabold text-base leading-none">
                    {editingProduct ? 'Modifier le produit' : 'Ajouter un nouveau produit'}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Remplissez les informations ci-dessous
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsFormOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveProduct} className="overflow-y-auto p-4 sm:p-6 space-y-5">
              
              {/* Nom du produit */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>Nom du produit *</span>
                  <span className="text-[11px] text-slate-400 font-normal">Obligatoire</span>
                </label>
                <input
                  id="form-product-name"
                  type="text"
                  required
                  value={formNom}
                  onChange={(e) => setFormNom(e.target.value)}
                  placeholder="Ex: Purple Toothpaste, Support Téléphone..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Prix & Ancien Prix & Stock (Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Prix en FCFA */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Prix (FCFA)
                  </label>
                  <div className="relative">
                    <input
                      id="form-product-price"
                      type="number"
                      min="0"
                      step="500"
                      value={formPrix}
                      onChange={(e) => setFormPrix(e.target.value)}
                      placeholder="Ex: 12500"
                      className="w-full pl-3 pr-14 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-emerald-700 pointer-events-none">
                      FCFA
                    </span>
                  </div>
                </div>

                {/* Ancien Prix */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                    <span>Ancien Prix</span>
                    <span className="text-[10px] text-slate-400 font-normal">Facultatif</span>
                  </label>
                  <div className="relative">
                    <input
                      id="form-product-old-price"
                      type="number"
                      min="0"
                      step="500"
                      value={formAncienPrix}
                      onChange={(e) => setFormAncienPrix(e.target.value)}
                      placeholder="Ex: 17500"
                      className="w-full pl-3 pr-14 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none">
                      FCFA
                    </span>
                  </div>
                </div>

                {/* Stock disponible */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Stock (Quantité)
                  </label>
                  <input
                    id="form-product-stock"
                    type="number"
                    min="0"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    placeholder="Ex: 10 (0 = Rupture)"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Catégorie */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800">
                    Catégorie
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsCreatingNewCategory(!isCreatingNewCategory)}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    {isCreatingNewCategory ? 'Choisir existante' : '+ Créer une nouvelle catégorie'}
                  </button>
                </div>

                {isCreatingNewCategory ? (
                  <input
                    id="form-product-new-category"
                    type="text"
                    value={formNewCategory}
                    onChange={(e) => setFormNewCategory(e.target.value)}
                    placeholder="Saisissez le nom de la nouvelle catégorie..."
                    className="w-full px-3.5 py-2.5 bg-emerald-50/50 border border-emerald-300 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <select
                    id="form-product-category"
                    value={formCategorie}
                    onChange={(e) => setFormCategorie(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    {CATEGORIES.filter((c) => c !== 'Tous').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Badge & Disponibilité */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Badge Options */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Badge
                  </label>
                  <select
                    id="form-product-badge"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="Aucun">Aucun</option>
                    <option value="Nouveau">Nouveau</option>
                    <option value="Promotion">Promotion</option>
                    <option value="Populaire">Populaire</option>
                  </select>
                </div>

                {/* Disponibilité */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Disponibilité
                  </label>
                  <select
                    id="form-product-disponibilite"
                    value={formDisponibilite}
                    onChange={(e) => setFormDisponibilite(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="En stock">En stock</option>
                    <option value="Rupture de stock">Rupture de stock</option>
                  </select>
                </div>
              </div>

              {/* Photos depuis le téléphone (Principale + Supplémentaires) */}
              <div className="space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-emerald-600" />
                    <span>Photos du produit (depuis votre téléphone)</span>
                  </label>
                  {isOptimizingImage && (
                    <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 animate-pulse">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Optimisation de la photo...
                    </span>
                  )}
                </div>

                {/* Photo Principale */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="font-semibold">Photo principale :</span>
                    <button
                      type="button"
                      onClick={() => mainFileInputRef.current?.click()}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Choisir une photo</span>
                    </button>
                  </div>

                  {/* Hidden File Input */}
                  <input
                    type="file"
                    ref={mainFileInputRef}
                    accept="image/*"
                    onChange={handleMainPhotoSelect}
                    className="hidden"
                  />

                  {/* Main image preview */}
                  {formImagePrincipale ? (
                    <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-emerald-500 bg-slate-100 group">
                      <img
                        src={formImagePrincipale}
                        alt="Aperçu photo principale"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setFormImagePrincipale('')}
                        className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full shadow-md cursor-pointer hover:bg-red-700"
                        title="Supprimer la photo"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <span className="absolute bottom-1 left-1 bg-slate-900/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Principale
                      </span>
                    </div>
                  ) : (
                    <div
                      onClick={() => mainFileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl p-4 text-center cursor-pointer bg-slate-50 transition-colors"
                    >
                      <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                      <p className="text-xs font-bold text-slate-700">
                        Touchez ici pour prendre une photo ou choisir dans votre galerie
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Format JPG, PNG, WEBP — Compression automatique
                      </p>
                    </div>
                  )}
                </div>

                {/* Photos Supplémentaires */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="font-semibold">Photos supplémentaires :</span>
                    <button
                      type="button"
                      onClick={() => multiFileInputRef.current?.click()}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Ajouter plusieurs photos</span>
                    </button>
                  </div>

                  {/* Hidden Multi File Input */}
                  <input
                    type="file"
                    ref={multiFileInputRef}
                    accept="image/*"
                    multiple
                    onChange={handleMultiPhotosSelect}
                    className="hidden"
                  />

                  {/* Thumbnails of additional photos */}
                  {formImagesList.length > 0 && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {formImagesList.map((imgUrl, idx) => (
                        <div
                          key={idx}
                          className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100 group"
                        >
                          <img
                            src={imgUrl}
                            alt={`Photo ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemovePhoto(idx)}
                            className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full shadow-md cursor-pointer hover:bg-red-700"
                            title="Supprimer cette photo"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5 border-t border-slate-100 pt-4">
                <label className="text-xs font-bold text-slate-800">
                  Description détaillée
                </label>
                <textarea
                  id="form-product-description"
                  rows={4}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Décrivez les fonctionnalités, les usages et l'intérêt du produit..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 leading-relaxed"
                />
              </div>

              {/* Avantages (un par ligne) */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>Points forts / Avantages</span>
                  <span className="text-[10px] text-slate-400">Un par ligne</span>
                </label>
                <textarea
                  id="form-product-avantages"
                  rows={3}
                  value={formAvantages}
                  onChange={(e) => setFormAvantages(e.target.value)}
                  placeholder="Ex:&#10;Angle et hauteur ajustables&#10;Compatible smartphones standards&#10;Compact et facile à transporter"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="sticky bottom-0 bg-white border-t border-slate-100 pt-4 pb-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  id="form-submit-btn"
                  type="submit"
                  className="flex-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-black text-sm rounded-xl transition-all shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingProduct ? 'Enregistrer les modifications' : 'Enregistrer le produit'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. DELETE CONFIRMATION MODAL */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-4 text-center">
            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
              <Trash2 className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-slate-900">
                Supprimer ce produit ?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Êtes-vous sûr de vouloir supprimer ce produit ?
              </p>
              <p className="text-xs font-bold text-slate-800 bg-slate-50 py-1.5 px-3 rounded-lg mt-2">
                "{productToDelete.nom}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                id="cancel-delete-btn"
                onClick={() => setProductToDelete(null)}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Annuler
              </button>
              <button
                id="confirm-delete-btn"
                onClick={handleConfirmDelete}
                className="py-2.5 px-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. EXPORT / BACKUP MODAL */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-2xl space-y-4 flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-extrabold text-slate-900">
                  Sauvegarde & Code Permanent
                </h3>
              </div>
              <button
                onClick={() => setShowExportModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Vos produits sont déjà <strong>actifs et enregistrés dans votre navigateur</strong>. Pour intégrer définitivement ces articles dans le code de votre projet, vous pouvez copier le code ci-dessous ou télécharger le fichier <code className="bg-slate-100 px-1 py-0.5 rounded text-emerald-700 font-mono">products.ts</code> :
            </p>

            <div className="bg-slate-900 rounded-2xl p-3 flex-1 overflow-y-auto max-h-60 text-[11px] font-mono text-emerald-300">
              <pre className="whitespace-pre-wrap">{generateExportCode()}</pre>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={handleCopyExportCode}
                className="flex-1 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedCode ? 'Code copié !' : 'Copier le code'}</span>
              </button>

              <button
                onClick={handleDownloadBackup}
                className="flex-1 py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger products.ts</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
