import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  Copy, 
  Check, 
  Smartphone, 
  FolderPlus, 
  Code, 
  Sparkles, 
  PlusCircle, 
  Trash2, 
  CheckCircle2,
  FileText,
  PhoneCall,
  Layers
} from 'lucide-react';
import { Product } from '../types';
import { CATEGORIES } from '../config';

interface OwnerGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddNewProductDirectly: (newProduct: Product) => void;
}

export const OwnerGuideModal: React.FC<OwnerGuideModalProps> = ({
  isOpen,
  onClose,
  onAddNewProductDirectly,
}) => {
  const [activeTab, setActiveTab] = useState<'guide' | 'generator' | 'config'>('guide');
  const [copiedCode, setCopiedCode] = useState(false);

  // Form states for the visual product generator
  const [formNom, setFormNom] = useState('');
  const [formPrix, setFormPrix] = useState(15000);
  const [formAncienPrix, setFormAncienPrix] = useState<number | undefined>(20000);
  const [formImage, setFormImage] = useState('mon-produit.jpg');
  const [formCategorie, setFormCategorie] = useState<string>(CATEGORIES[1] || 'Accessoires Auto');
  const [formDescription, setFormDescription] = useState('Description de mon nouveau produit de haute qualité.');
  const [formAvantages, setFormAvantages] = useState('Aimant ultra puissant\nInstallation facile en 5s\nGarantie 6 mois');
  const [formIsNew, setFormIsNew] = useState(true);
  const [formIsPromo, setFormIsPromo] = useState(true);
  const [formStock, setFormStock] = useState<'En stock' | 'Sur commande' | 'Rupture de stock'>('En stock');
  const [generatedCodeResult, setGeneratedCodeResult] = useState('');
  const [justAddedAlert, setJustAddedAlert] = useState(false);

  if (!isOpen) return null;

  const sampleTemplateCode = `// 📋 MODÈLE DE PRODUIT À COPIER / COLLER DANS src/data/products.ts :
{
  id: "support-telephone-magnetique",
  nom: "Support Téléphone Magnétique",
  prix: 12500,
  ancienPrix: 17500, // Optionnel (pour afficher une promotion)
  imagePrincipale: "/images/products/support-telephone.jpg",
  images: [
    "/images/products/support-telephone.jpg",
  ],
  description: "Support pratique pour maintenir votre téléphone en voiture.",
  avantages: [
    "Aimant puissant N52",
    "Rotation à 360 degrés",
    "Installation rapide",
  ],
  caracteristiques: {
    "Matériau": "Aluminium de qualité",
    "Compatibilité": "Universel pour tous téléphones",
  },
  disponibilite: "En stock", // "En stock" | "Sur commande" | "Rupture de stock"
  badgeNouveau: true,
  badgePromo: true,
  categorie: "Accessoires Auto",
  note: 4.9,
  avisNombre: 15,
},`;

  const handleGenerateCode = () => {
    const slug = formNom
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'nouveau-produit';

    const cleanImgPath = formImage.startsWith('/') 
      ? formImage 
      : `/images/products/${formImage}`;

    const avantagesList = formAvantages
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const generated = `{
  id: "${slug}-${Date.now().toString().slice(-4)}",
  nom: "${formNom.replace(/"/g, '\\"') || 'Nouveau Produit'}",
  prix: ${Number(formPrix) || 0},
  ancienPrix: ${formAncienPrix ? Number(formAncienPrix) : 'undefined'},
  imagePrincipale: "${cleanImgPath}",
  images: ["${cleanImgPath}"],
  description: "${formDescription.replace(/"/g, '\\"')}",
  avantages: ${JSON.stringify(avantagesList, null, 4)},
  caracteristiques: {
    "Qualité": "Certifiée & Garantie",
    "Livraison": "24h à 48h",
  },
  disponibilite: "${formStock}",
  badgeNouveau: ${formIsNew},
  badgePromo: ${formIsPromo},
  categorie: "${formCategorie}",
  note: 5.0,
  avisNombre: 1,
},`;

    setGeneratedCodeResult(generated);
  };

  const handleTestInLiveStore = () => {
    const slug = formNom
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'nouveau-produit';

    const cleanImgPath = formImage.startsWith('/') 
      ? formImage 
      : `/images/products/${formImage}`;

    const avantagesList = formAvantages
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const newProd: Product = {
      id: `${slug}-${Date.now().toString().slice(-4)}`,
      nom: formNom || 'Nouveau Produit ABou Shop',
      prix: Number(formPrix) || 10000,
      ancienPrix: formAncienPrix ? Number(formAncienPrix) : undefined,
      imagePrincipale: cleanImgPath,
      images: [cleanImgPath],
      description: formDescription,
      avantages: avantagesList,
      caracteristiques: {
        "Qualité": "Certifiée ABou Shop",
        "Disponibilité": formStock,
      },
      disponibilite: formStock,
      badgeNouveau: formIsNew,
      badgePromo: formIsPromo,
      categorie: formCategorie,
      note: 5.0,
      avisNombre: 1,
    };

    onAddNewProductDirectly(newProd);
    setJustAddedAlert(true);
    setTimeout(() => {
      setJustAddedAlert(false);
      onClose();
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="fixed inset-0" onClick={onClose} />

      <div
        id="owner-guide-modal"
        className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-white">
                Espace Propriétaire : Guide & Gestion Simple
              </h2>
              <p className="text-xs text-slate-400">
                Gérez facilement vos produits sur ABou Shop sans coder
              </p>
            </div>
          </div>

          <button
            id="close-guide-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-semibold px-4 pt-2 gap-2">
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-4 py-2.5 rounded-t-xl transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-white text-slate-900 border-t-2 border-emerald-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>Guide Pas à Pas (9 Étapes)</span>
          </button>

          <button
            onClick={() => setActiveTab('generator')}
            className={`px-4 py-2.5 rounded-t-xl transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'generator'
                ? 'bg-white text-slate-900 border-t-2 border-emerald-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Générateur de Produit Rapide</span>
          </button>

          <button
            onClick={() => setActiveTab('config')}
            className={`px-4 py-2.5 rounded-t-xl transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'config'
                ? 'bg-white text-slate-900 border-t-2 border-emerald-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <PhoneCall className="w-4 h-4 text-teal-600" />
            <span>Changer WhatsApp / Infos</span>
          </button>
        </div>

        {/* Tab 1: Step by Step Guide */}
        {activeTab === 'guide' && (
          <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-sm">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
              <h3 className="font-extrabold text-emerald-900 text-sm flex items-center gap-2 mb-1">
                <Smartphone className="w-4 h-4 text-emerald-700" />
                <span>COMMENT AJOUTER UN PRODUIT (MÉTHODE SIMPLE)</span>
              </h3>
              <p className="text-xs text-emerald-800">
                Toutes les informations de vos produits sont regroupées dans un seul fichier :{' '}
                <code className="bg-emerald-100 px-1.5 py-0.5 rounded font-mono font-bold">
                  src/data/products.ts
                </code>
              </p>
            </div>

            {/* 9 Steps List */}
            <div className="space-y-3">
              <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <div className="font-bold text-slate-900 text-xs">ÉTAPE 1 : Prendre la photo</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Prenez la photo avec votre téléphone, renommez-la simplement (ex:{' '}
                    <code>support-telephone.jpg</code>) et placez-la dans{' '}
                    <code>images/products/</code>.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <div className="font-bold text-slate-900 text-xs">
                    ÉTAPE 2 : Ouvrir le fichier des produits
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Ouvrez le fichier <code>src/data/products.ts</code> (ou utilisez l'onglet Générateur).
                  </p>
                </div>
              </div>

              <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <div className="font-bold text-slate-900 text-xs">
                    ÉTAPE 3 : Copier le modèle d'un produit existant
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Copiez le bloc de code ci-dessous (ou un produit existant).
                  </p>
                </div>
              </div>

              <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  4 - 7
                </span>
                <div>
                  <div className="font-bold text-slate-900 text-xs">
                    ÉTAPES 4 À 7 : Remplir le nom, prix, description et photo
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Remplissez <code>nom: "Votre Article"</code>, <code>prix: 15000</code>,{' '}
                    <code>imagePrincipale: "/images/products/votre-photo.jpg"</code>.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  8-9
                </span>
                <div>
                  <div className="font-bold text-emerald-900 text-xs">
                    ÉTAPES 8 & 9 : Enregistrer et publier
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Enregistrez le fichier. Votre nouveau produit s'affiche automatiquement dans la grille et possède sa fiche complète avec commande WhatsApp !
                  </p>
                </div>
              </div>
            </div>

            {/* Template snippet box with Copy button */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">
                  Modèle de code prêt à être copié :
                </span>
                <button
                  onClick={() => copyToClipboard(sampleTemplateCode)}
                  className="text-xs font-semibold px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copié !</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copier le modèle</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="bg-slate-950 text-slate-200 p-4 rounded-2xl text-xs font-mono overflow-x-auto border border-slate-800 leading-relaxed max-h-56">
                {sampleTemplateCode}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 2: Visual Generator Tool */}
        {activeTab === 'generator' && (
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-amber-900">
              <p className="font-bold">
                ✨ Outil rapide : Remplissez ce formulaire pour créer votre produit en 30 secondes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nom du produit :</label>
                <input
                  type="text"
                  value={formNom}
                  onChange={(e) => setFormNom(e.target.value)}
                  placeholder="ex: Support Téléphone Magnétique"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Catégorie :</label>
                <select
                  value={formCategorie}
                  onChange={(e) => setFormCategorie(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white"
                >
                  {CATEGORIES.filter((c) => c !== 'Tous').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Prix de vente (FCFA) :</label>
                <input
                  type="number"
                  value={formPrix}
                  onChange={(e) => setFormPrix(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Ancien prix barré (FCFA - Optionnel) :
                </label>
                <input
                  type="number"
                  value={formAncienPrix || ''}
                  onChange={(e) =>
                    setFormAncienPrix(e.target.value ? Number(e.target.value) : undefined)
                  }
                  placeholder="ex: 20000"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">
                  Nom du fichier photo (placé dans images/products/) :
                </label>
                <input
                  type="text"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="support-telephone.jpg"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Description :</label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">
                  Points forts / Avantages (1 par ligne) :
                </label>
                <textarea
                  rows={3}
                  value={formAvantages}
                  onChange={(e) => setFormAvantages(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Disponibilité :</label>
                <select
                  value={formStock}
                  onChange={(e) => setFormStock(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="En stock">En stock</option>
                  <option value="Sur commande">Sur commande</option>
                  <option value="Rupture de stock">Rupture de stock</option>
                </select>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsNew}
                    onChange={(e) => setFormIsNew(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                  />
                  <span className="font-semibold text-slate-700">Badge Nouveau</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsPromo}
                    onChange={(e) => setFormIsPromo(e.target.checked)}
                    className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4"
                  />
                  <span className="font-semibold text-slate-700">Badge Promo</span>
                </label>
              </div>
            </div>

            {/* Buttons for Generator */}
            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                onClick={handleGenerateCode}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Code className="w-4 h-4 text-emerald-400" />
                <span>Générer le code TypeScript</span>
              </button>

              <button
                onClick={handleTestInLiveStore}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Tester immédiatement sur la boutique</span>
              </button>
            </div>

            {justAddedAlert && (
              <div className="p-3 bg-emerald-100 text-emerald-900 rounded-xl font-bold flex items-center gap-2 animate-bounce">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Produit ajouté en direct ! Fermeture du guide...</span>
              </div>
            )}

            {/* Output code */}
            {generatedCodeResult && (
              <div className="space-y-1.5 pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">
                    Code à coller dans <code>src/data/products.ts</code> :
                  </span>
                  <button
                    onClick={() => copyToClipboard(generatedCodeResult)}
                    className="text-xs text-emerald-700 font-bold hover:underline flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copier ce code</span>
                  </button>
                </div>
                <pre className="bg-slate-950 text-emerald-400 p-4 rounded-xl font-mono text-[11px] overflow-x-auto max-h-48 border border-slate-800">
                  {generatedCodeResult}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Configuration Info */}
        {activeTab === 'config' && (
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-3">
              <h3 className="font-extrabold text-teal-950 text-sm flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-teal-700" />
                <span>Modifier le numéro WhatsApp ou les paramètres</span>
              </h3>
              <p className="text-teal-900 leading-relaxed">
                Le numéro WhatsApp est centralisé dans un seul fichier :{' '}
                <code className="bg-white px-2 py-0.5 rounded font-bold">src/config.ts</code>
              </p>
            </div>

            <div className="space-y-3 text-slate-700">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="font-bold text-slate-900">📱 Comment changer le numéro WhatsApp :</div>
                <p className="text-slate-600 mt-1">
                  Ouvrez <code>src/config.ts</code> et modifiez la première ligne :
                  <br />
                  <code className="text-emerald-700 font-mono font-bold block mt-1 bg-white p-2 rounded border border-slate-200">
                    export const WHATSAPP_NUMBER = "221770000000";
                  </code>
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="font-bold text-slate-900">🏷️ Comment changer le Nom de la boutique :</div>
                <p className="text-slate-600 mt-1">
                  Dans <code>src/config.ts</code>, modifiez la valeur de <code>nomBoutique: "ABou Shop"</code>.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="font-bold text-slate-900">🚚 Comment modifier les délais de livraison :</div>
                <p className="text-slate-600 mt-1">
                  Dans <code>src/config.ts</code>, modifiez <code>delaiLivraison: "Livraison 24h / 48h"</code>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-slate-100 px-5 py-3 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">
            Guide ABou Shop • Simple & Facile
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 cursor-pointer"
          >
            Fermer le guide
          </button>
        </div>
      </div>
    </div>
  );
};
