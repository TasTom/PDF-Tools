/**
 * Guides pratiques associés aux dix outils.
 *
 * Chaque guide explique une opération réelle, ses limites et les erreurs
 * fréquentes. Le contenu est volontairement factuel : il décrit le comportement
 * de l'outil correspondant, sans promesse de gain ou de sécurité que le
 * service ne peut pas tenir.
 */

export type GuideFaq = {
  question: string;
  answer: string;
};

export type Guide = {
  /** Même slug que l'outil associé. */
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  readingTime: number;
  published: string;
  modified: string;
  lead: string;
  steps: string[];
  why: string;
  tips: string[];
  faq: GuideFaq[];
  /** Outils complémentaires proposés en fin de guide. */
  related: string[];
};

export const GUIDE_PUBLISHED = '2026-12-22';
export const GUIDE_MODIFIED = '2026-12-22';

export const GUIDES: Guide[] = [
  {
    slug: 'merge',
    title: 'Fusionner des PDF : le guide pratique',
    metaTitle: 'Comment fusionner des PDF en ligne',
    metaDescription:
      'Fusionnez plusieurs PDF en un seul document, dans l’ordre de votre choix, sans installation. Étapes, bonnes pratiques et erreurs à éviter.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Réunir un contrat, ses annexes et une pièce justificative dans un seul fichier se fait en quelques secondes. Le point délicat n’est pas la fusion elle-même, mais l’ordre des documents et la vérification des pages.',
    steps: [
      'Préparez vos fichiers et nommez-les dans l’ordre souhaité (01-contrat.pdf, 02-annexe.pdf…).',
      'Ouvrez l’outil Fusionner, puis déposez les PDF ou sélectionnez-les. L’ordre d’ajout détermine l’ordre des documents.',
      'Vérifiez la liste avant de lancer : un fichier manquant se repère maintenant, pas après.',
      'Cliquez sur Fusionner, téléchargez le résultat et ouvrez-le pour contrôler la première et la dernière page.',
    ],
    why:
      'La fusion recopie les pages telles quelles : le texte reste sélectionnable et les images ne sont pas réencodées. En revanche, un document signé électroniquement peut perdre certaines preuves techniques de signature lorsqu’il traverse un outil tiers. Pour un dossier signé, vérifiez le document final dans votre lecteur habituel.',
    tips: [
      'Numérotez les fichiers avant l’envoi : l’ordre de dépôt compte, pas le tri alphabétique de votre explorateur.',
      'Pour un dossier volumineux, fusionnez par blocs (contrat, annexes, justificatifs), puis réunissez les blocs.',
      'Sur des scans, le poids final est proche de la somme des fichiers : compressez le résultat si nécessaire.',
    ],
    faq: [
      {
        question: 'La fusion modifie-t-elle la qualité des pages ?',
        answer:
          'Non. Les pages sont recopiées telles quelles : textes, images et polices restent identiques. Seuls les signets et formulaires interactifs peuvent perdre quelques attributs selon leur complexité.',
      },
      {
        question: 'Combien de fichiers puis-je réunir ?',
        answer:
          'L’outil accepte plusieurs PDF dans la limite affichée sur la page. Au-delà, regroupez-les en deux passages. Chaque fichier doit respecter la taille maximale indiquée.',
      },
      {
        question: 'Mes fichiers sont-ils conservés ?',
        answer:
          'Non. Ils sont traités le temps de l’opération puis supprimés ; aucun exemplaire n’est conservé.',
      },
      {
        question: 'Puis-je fusionner un PDF protégé par mot de passe ?',
        answer:
          'Pas directement : retirez d’abord la protection avec l’outil Déverrouiller, en connaissant le mot de passe, puis fusionnez le document obtenu.',
      },
    ],
    related: ['split', 'compress', 'protect'],
  },
  {
    slug: 'split',
    title: 'Découper un PDF : extraire ou séparer des pages',
    metaTitle: 'Comment découper un PDF en ligne',
    metaDescription:
      'Extrayez les pages utiles d’un PDF (1,3,5-8) ou séparez-le page par page en quelques secondes. Guide pratique, syntaxe et FAQ.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Un PDF de 80 pages dont seules trois vous intéressent, un scan à répartir entre plusieurs destinataires : le découpage évite d’envoyer ou d’archiver tout le document.',
    steps: [
      'Ouvrez l’outil Découper et déposez le PDF.',
      'Dans le champ « Pages à extraire », saisissez par exemple 1,3,5-8. Laissez le champ vide pour obtenir une page par fichier.',
      'Lancez l’opération, puis téléchargez l’archive ZIP.',
      'Ouvrez quelques fichiers au hasard pour vérifier la numérotation avant diffusion.',
    ],
    why:
      'La syntaxe accepte des pages isolées et des plages, séparées par des virgules. Une plage 5-8 inclut les pages 5 et 8. Les numéros correspondent à l’ordre du document, pas aux numéros imprimés en bas de page : un rapport avec une page de garde non numérotée peut décaler les repères.',
    tips: [
      'Pour envoyer seulement les pages 12 à 14 à un client, extrayez 12-14 : un seul PDF est produit dans l’archive.',
      'Pour archiver chaque facture séparément, laissez le champ vide : l’outil produit un fichier par page.',
      'Vérifiez toujours la première et la dernière page extraite : c’est là que les erreurs de plage se voient.',
    ],
    faq: [
      {
        question: 'Comment sélectionner plusieurs pages séparées ?',
        answer:
          'Séparez les numéros par des virgules : 1,3,5-8 extrait les pages 1, 3, 5, 6, 7 et 8.',
      },
      {
        question: 'Que contient l’archive ZIP ?',
        answer:
          'Le PDF extrait lorsque vous indiquez une plage, ou un PDF par page lorsque le champ est vide. Le nom et la taille des fichiers sont affichés après traitement.',
      },
      {
        question: 'L’ordre des pages est-il conservé ?',
        answer:
          'Oui, les pages sont extraites dans l’ordre du document d’origine, pas dans l’ordre de saisie.',
      },
      {
        question: 'Un PDF protégé peut-il être découpé ?',
        answer:
          'Non, retirez d’abord le mot de passe avec l’outil Déverrouiller.',
      },
    ],
    related: ['merge', 'to-image', 'compress'],
  },
  {
    slug: 'compress',
    title: 'Compresser un PDF : réduire le poids sans perdre en lisibilité',
    metaTitle: 'Comment compresser un PDF en ligne',
    metaDescription:
      'Allégez un PDF trop lourd en réencodant ses images. Trois niveaux de compression (100, 160, 250 ppp), sans jamais produire un fichier plus gros que l’original.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Un PDF scanné de 20 Mo bloque souvent un formulaire ou une boîte mail. La compression agit principalement sur les images intégrées, qui représentent l’essentiel du poids d’un dossier scanné.',
    steps: [
      'Déposez le PDF dans l’outil Compresser.',
      'Choisissez le niveau : Forte (environ 100 ppp), Moyenne (environ 160 ppp) ou Légère (environ 250 ppp).',
      'Lancez la compression et comparez la taille obtenue à celle du fichier d’origine.',
      'Téléchargez le document compressé et vérifiez quelques pages, notamment les zones de texte fin.',
    ],
    why:
      'Le réglage agit sur la résolution et la qualité des images : plus le niveau est fort, plus le fichier est léger, au prix de la netteté des scans. Le texte vectoriel reste net à tous les niveaux. Le service garantit que le fichier renvoyé n’est jamais plus lourd que l’original.',
    tips: [
      'Pour un envoi administratif, testez le niveau Moyen et vérifiez que les tampons et signatures restent lisibles.',
      'Un PDF déjà très optimisé, sans images lourdes, gagnera peu : la compression ne crée pas de gain là où il n’y a rien à réencoder.',
      'Conservez toujours l’original non compressé pour l’archivage.',
    ],
    faq: [
      {
        question: 'Quel niveau choisir pour un dossier administratif ?',
        answer:
          'Le niveau Moyen convient dans la plupart des cas : il réduit nettement le poids tout en gardant les textes et tampons lisibles. Montez en Légère si le document doit rester imprimable en haute définition.',
      },
      {
        question: 'La compression dégrade-t-elle le texte ?',
        answer:
          'Non. Le texte vectoriel n’est pas concerné par la réduction de résolution des images. Seules les images intégrées (scans, photos) peuvent perdre en netteté.',
      },
      {
        question: 'Le fichier peut-il être plus lourd qu’avant ?',
        answer:
          'Non. L’outil renvoie le fichier compressé uniquement s’il est plus léger que l’original.',
      },
      {
        question: 'Peut-on compresser un PDF protégé ?',
        answer:
          'Retirez la protection au préalable avec l’outil Déverrouiller.',
      },
    ],
    related: ['merge', 'to-image', 'watermark'],
  },
  {
    slug: 'to-image',
    title: 'Convertir un PDF en images PNG ou JPEG',
    metaTitle: 'Convertir un PDF en images PNG ou JPEG',
    metaDescription:
      'Transformez chaque page d’un PDF en image PNG ou JPEG, en 72, 150 ou 300 ppp. Idéal pour les aperçus, les réseaux sociaux ou l’impression.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Convertir un PDF en images sert à publier un aperçu, à insérer des pages dans une présentation ou à imprimer une page dans un format maîtrisé. Le choix du format et de la résolution détermine le poids et la netteté.',
    steps: [
      'Déposez le PDF dans l’outil PDF → Image.',
      'Choisissez le format : PNG pour les aplats nets et les captures sans perte, JPEG pour les photos et les fichiers plus légers.',
      'Choisissez la résolution : 72 ppp pour l’écran, 150 ppp pour un usage standard, 300 ppp pour l’impression.',
      'Lancez la conversion et téléchargez l’archive ZIP contenant une image par page.',
    ],
    why:
      'Chaque page devient un fichier image distinct. À 300 ppp, une page A4 dépasse facilement 2500 pixels de large : c’est la bonne valeur pour l’impression, mais surdimensionnée pour une vignette web. À l’inverse, 72 ppp suffit pour un aperçu à l’écran.',
    tips: [
      'Pour un site web, préférez 72 ou 150 ppp et le format JPEG, puis compressez si nécessaire.',
      'Pour un document avec du texte fin, le PNG à 150 ou 300 ppp reste plus net que le JPEG.',
      'Renommez les fichiers exportés avant de les publier : leur nom suit l’ordre des pages.',
    ],
    faq: [
      {
        question: 'Quelle résolution choisir ?',
        answer:
          '72 ppp suffit pour un écran, 150 ppp pour un usage général, 300 ppp pour l’impression.',
      },
      {
        question: 'PNG ou JPEG ?',
        answer:
          'PNG pour les schémas, captures et textes fins ; JPEG pour les photos, plus léger.',
      },
      {
        question: 'Comment récupérer les images ?',
        answer:
          'La conversion produit une archive ZIP contenant une image par page.',
      },
      {
        question: 'Les images sont-elles floues ?',
        answer:
          'À 72 ppp, une image agrandie paraît douce. Augmentez la résolution pour l’impression.',
      },
    ],
    related: ['from-images', 'split', 'compress'],
  },
  {
    slug: 'from-images',
    title: 'Assembler des images en PDF : une image par page',
    metaTitle: 'Créer un PDF à partir d’images PNG ou JPEG',
    metaDescription:
      'Réunissez des PNG ou JPEG en un seul document PDF, une image par page, dans l’ordre choisi. Guide pratique et réponses aux questions courantes.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Un dossier de photos, des captures de reçus ou un portfolio : assembler des images en PDF donne un document unique, facile à envoyer et à archiver.',
    steps: [
      'Préparez vos images au format PNG ou JPEG et renommez-les dans l’ordre souhaité.',
      'Ouvrez l’outil Image → PDF et déposez toutes les images.',
      'Vérifiez l’ordre de la liste : chaque image occupe une page, dans l’ordre d’ajout.',
      'Lancez l’assemblage et téléchargez le PDF obtenu.',
    ],
    why:
      'Chaque image est placée seule sur sa page, sans redimensionnement ni filigrane ajouté. L’ordre est celui de la liste : un tri alphabétique cohérent (01.jpg, 02.jpg…) évite les mauvaises surprises. Le poids du PDF dépend directement de la résolution de vos images.',
    tips: [
      'Pour un dossier de reçus, numérotez les images dans l’ordre chronologique avant l’envoi.',
      'Pour un portfolio, redimensionnez et compressez d’abord les photos : le PDF final n’en sera que plus léger.',
      'Vérifiez l’orientation des photos prises au téléphone avant l’assemblage.',
    ],
    faq: [
      {
        question: 'Quels formats d’images sont acceptés ?',
        answer: 'PNG et JPEG.',
      },
      {
        question: 'Puis-je mettre plusieurs images par page ?',
        answer:
          'Non. L’outil place une image par page, dans l’ordre du dépôt.',
      },
      {
        question: 'Comment garder l’ordre de mes photos ?',
        answer:
          'Renommez-les avec un préfixe numérique (01-, 02-…) et déposez-les dans cet ordre.',
      },
      {
        question: 'L’outil ajoute-t-il un filigrane ?',
        answer:
          'Non, aucune modification n’est ajoutée aux images en dehors de leur mise en page.',
      },
    ],
    related: ['to-image', 'merge', 'rotate'],
  },
  {
    slug: 'protect',
    title: 'Protéger un PDF par mot de passe',
    metaTitle: 'Comment protéger un PDF par mot de passe',
    metaDescription:
      'Verrouillez un PDF avec un mot de passe pour restreindre son ouverture. Bonnes pratiques, choix du mot de passe et limites à connaître.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Un relevé bancaire, un contrat ou une pièce d’identité envoyé par mail mérite mieux qu’une simple pièce jointe. Ajouter un mot de passe à l’ouverture est la première barrière, simple et utile.',
    steps: [
      'Déposez le PDF dans l’outil Protéger.',
      'Saisissez le mot de passe à appliquer dans le champ prévu.',
      'Lancez la protection et téléchargez le document protégé.',
      'Transmettez le mot de passe par un autre canal que le mail contenant le fichier (SMS, appel, messagerie chiffrée).',
    ],
    why:
      'Le mot de passe demandé à l’ouverture empêche un tiers de lire le document sans le connaître. Il ne remplace pas une politique de partage : si le destinataire reçoit le mot de passe dans le même message que le fichier, la protection ne sert plus. Choisissez un mot de passe long et transmettez-le séparément.',
    tips: [
      'Utilisez une phrase de passe d’au moins 12 caractères, unique pour ce document.',
      'Conservez toujours une copie non protégée et notez le mot de passe dans un gestionnaire de mots de passe.',
      'N’envoyez jamais le mot de passe dans le même mail que le PDF.',
    ],
    faq: [
      {
        question: 'Quel type de protection est appliqué ?',
        answer:
          'Une protection par mot de passe à l’ouverture : le lecteur PDF demande le mot de passe avant d’afficher le document.',
      },
      {
        question: 'Que faire si j’oublie le mot de passe ?',
        answer:
          'Sans le mot de passe, le document protégé ne peut pas être ouvert. Conservez l’original non protégé et votre mot de passe dans un gestionnaire dédié.',
      },
      {
        question: 'Puis-je protéger un PDF déjà protégé ?',
        answer:
          'Retirez d’abord l’ancienne protection avec l’outil Déverrouiller si vous connaissez le mot de passe actuel.',
      },
      {
        question: 'Le mot de passe est-il conservé par le service ?',
        answer:
          'Non. Il est utilisé le temps de l’opération et n’est pas stocké.',
      },
    ],
    related: ['unprotect', 'watermark', 'compress'],
  },
  {
    slug: 'unprotect',
    title: 'Déverrouiller un PDF dont vous connaissez le mot de passe',
    metaTitle: 'Comment retirer le mot de passe d’un PDF',
    metaDescription:
      'Retirez la protection par mot de passe d’un PDF que vous possédez, pour le lire, le fusionner ou l’archiver plus facilement.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Vous avez reçu un PDF protégé dont vous connaissez le mot de passe, mais votre lecteur ou votre espace client refuse de l’ouvrir ou de le fusionner. Retirer la protection produit une copie lisible, à conserver avec soin.',
    steps: [
      'Déposez le PDF protégé dans l’outil Déverrouiller.',
      'Saisissez le mot de passe actuel du document.',
      'Lancez le déverrouillage et téléchargez la copie obtenue.',
      'Stockez cette copie non protégée dans un emplacement sécurisé, ou reprotégez-la si elle doit être transmise.',
    ],
    why:
      'Le déverrouillage ne casse aucun chiffrement : il faut fournir le mot de passe actuel. L’outil s’adresse donc uniquement aux propriétaires de leurs documents ou aux personnes autorisées à les traiter. Une copie déverrouillée n’est plus protégée : à manipuler avec les mêmes précautions que l’original.',
    tips: [
      'Utilisez l’outil uniquement sur des documents que vous êtes autorisé à modifier.',
      'Après déverrouillage, supprimez la copie non protégée si vous n’en avez plus besoin.',
      'Pour envoyer le document à un tiers, reprotégez-le avec un nouveau mot de passe transmis séparément.',
    ],
    faq: [
      {
        question: 'Puis-je déverrouiller un PDF sans en connaître le mot de passe ?',
        answer:
          'Non. L’outil exige le mot de passe actuel et ne contourne aucune protection.',
      },
      {
        question: 'Le document d’origine est-il modifié ?',
        answer:
          'Non. Une copie déverrouillée est produite ; l’original reste intact.',
      },
      {
        question: 'Pourquoi retirer la protection ?',
        answer:
          'Pour fusionner le document avec d’autres, l’importer dans un espace qui refuse les PDF protégés ou l’archiver dans un coffre-fort.',
      },
      {
        question: 'La copie obtenue est-elle sécurisée ?',
        answer:
          'Elle ne demande plus de mot de passe à l’ouverture : conservez-la dans un emplacement protégé.',
      },
    ],
    related: ['protect', 'split', 'compress'],
  },
  {
    slug: 'watermark',
    title: 'Ajouter un filigrane à un PDF',
    metaTitle: 'Comment ajouter un filigrane à un PDF',
    metaDescription:
      'Marquez chaque page d’un texte en diagonale, avec une opacité réglable, pour identifier un document confidentiel ou un brouillon.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Mentionner « CONFIDENTIEL », « BROUILLON » ou le nom du destinataire sur chaque page dissuade la diffusion non autorisée et permet d’identifier la source d’une fuite. Le filigrane doit rester discret mais lisible.',
    steps: [
      'Déposez le PDF dans l’outil Filigrane.',
      'Saisissez le texte du filigrane, par exemple CONFIDENTIEL ou BROUILLON.',
      'Choisissez l’opacité : Très discrète (0,1), Discrète (0,3), Marquée (0,6) ou Opaque (1).',
      'Lancez l’application et vérifiez le rendu sur une page claire et une page foncée.',
    ],
    why:
      'Le texte est appliqué en diagonale sur chaque page. Une opacité de 0,3 marque le document sans gêner la lecture ; 0,6 et 1 sont réservés aux documents qui ne doivent pas être réutilisés tels quels. Le filigrane n’est pas une protection cryptographique : il se superpose au contenu.',
    tips: [
      'Adaptez le texte au destinataire (nom, service, date) pour identifier une fuite.',
      'Sur un document très dense, restez à 0,3 pour ne pas nuire à la lecture.',
      'Pour un brouillon, le filigrane ne remplace pas une mention dans le contenu : combinez les deux.',
    ],
    faq: [
      {
        question: 'Le filigrane est-il appliqué à toutes les pages ?',
        answer:
          'Oui, chaque page du document reçoit le texte en diagonale.',
      },
      {
        question: 'Quelle opacité choisir ?',
        answer:
          '0,3 pour un usage courant, 0,1 pour un rappel très discret, 0,6 ou 1 pour un marquage fort.',
      },
      {
        question: 'Peut-on retirer un filigrane ?',
        answer:
          'L’outil applique le filigrane au document produit ; travaillez toujours sur l’original si vous devez modifier le texte.',
      },
      {
        question: 'Le filigrane empêche-t-il la copie du texte ?',
        answer:
          'Non. C’est une marque visuelle, pas une restriction technique d’édition.',
      },
    ],
    related: ['protect', 'rotate', 'crop'],
  },
  {
    slug: 'rotate',
    title: 'Pivoter les pages d’un PDF : redresser un scan',
    metaTitle: 'Comment pivoter les pages d’un PDF',
    metaDescription:
      'Faites pivoter toutes les pages ou seulement certaines, de 90°, 180° ou 270°, pour redresser un document scanné de travers.',
    readingTime: 4,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Un scan passé à l’envers ou de côté arrive régulièrement dans les boîtes mail. Pivoter les pages rétablit une lecture normale sans rouvrir le fichier dans un logiciel de montage.',
    steps: [
      'Déposez le PDF dans l’outil Pivoter.',
      'Choisissez l’angle : 90° ou 270° dans le sens horaire, ou 180° pour remettre à l’endroit.',
      'Indiquez les pages concernées (par exemple 1,3,5-8), ou laissez vide pour tout le document.',
      'Lancez la rotation et vérifiez une page de chaque orientation.',
    ],
    why:
      'La rotation s’applique dans le sens horaire, page par page. Elle est enregistrée comme une rotation de page dans le PDF : le contenu n’est pas réencodé et ne perd pas en qualité. Les numéros de pages concernent l’ordre du document, pas les numéros imprimés.',
    tips: [
      'Laissez le champ vide quand tout le document est concerné, c’est le cas le plus fréquent.',
      'Après rotation, utilisez Recadrer si des marges noires apparaissent sur les bords.',
      'Vérifiez les pages mixtes : un document peut contenir des pages paysage et portrait.',
    ],
    faq: [
      {
        question: 'Dans quel sens tourne 90° ?',
        answer:
          'Dans le sens horaire. 270° revient à tourner de 90° dans l’autre sens.',
      },
      {
        question: 'Puis-je ne pivoter que certaines pages ?',
        answer:
          'Oui, saisissez leurs numéros dans Pages concernées (par exemple 1,3,5-8). Laissez vide pour toutes.',
      },
      {
        question: 'La qualité est-elle modifiée ?',
        answer:
          'Non. La rotation est enregistrée sans réencoder le contenu.',
      },
      {
        question: 'Comment sélectionner des pages ?',
        answer:
          'Même syntaxe que le découpage : numéros isolés et plages séparés par des virgules.',
      },
    ],
    related: ['crop', 'split', 'to-image'],
  },
  {
    slug: 'crop',
    title: 'Recadrer les pages d’un PDF : dimensions en points',
    metaTitle: 'Comment recadrer un PDF en ligne',
    metaDescription:
      'Réduisez les pages d’un PDF à une zone précise en points typographiques : comprendre les paramètres x, y, largeur et hauteur pour recadrer sans erreur.',
    readingTime: 5,
    published: GUIDE_PUBLISHED,
    modified: GUIDE_MODIFIED,
    lead:
      'Recadrer sert à supprimer des marges trop larges, masquer une zone de brouillon ou préparer un document pour l’impression. Avec un PDF, le cadrage se fait en points typographiques : quelques repères suffisent.',
    steps: [
      'Déposez le PDF dans l’outil Recadrer.',
      'Renseignez x (marge à retirer à gauche) et y (marge à retirer en bas), en points.',
      'Renseignez w (largeur conservée) et h (hauteur conservée), en points. Par défaut, w et h valent 595 × 842, les dimensions d’une page A4.',
      'Lancez le recadrage et vérifiez le résultat sur la première page avant de télécharger.',
    ],
    why:
      'Un point vaut 1/72 de pouce : une page A4 mesure 595 × 842 points, une page Letter 612 × 792 points. x et y définissent le coin inférieur gauche de la zone conservée, depuis la gauche et depuis le bas de la page ; w et h donnent sa taille. Le contenu en dehors de cette zone est retiré de l’affichage.',
    tips: [
      'Pour retirer 1 cm de chaque côté au format A4 : x=28, y=28, w=539, h=786 (1 cm ≈ 28,3 points).',
      'Pour ne garder que la moitié supérieure d’une A4 : x=0, y=421, w=595, h=421.',
      'Imprimez une page test : un cadrage trop serré coupe les numéros de page ou les signatures.',
    ],
    faq: [
      {
        question: 'Qu’est-ce qu’un point typographique ?',
        answer:
          'Une unité de mesure de l’imprimerie : 1 point = 1/72 de pouce, soit environ 0,353 mm. Une page A4 fait 595 × 842 points.',
      },
      {
        question: 'Comment calculer w et h ?',
        answer:
          'w et h sont la largeur et la hauteur de la zone à conserver, en points, à partir du coin (x, y). Pour une page A4, la valeur par défaut 595 × 842 conserve la page entière.',
      },
      {
        question: 'Quelles dimensions pour une page Letter ?',
        answer:
          '612 × 792 points. Vérifiez le format d’origine avant de recadrer un document venu des États-Unis.',
      },
      {
        question: 'Le contenu supprimé est-il perdu ?',
        answer:
          'Il est retiré de la zone visible du document produit. Conservez l’original si vous avez besoin de le récupérer.',
      },
    ],
    related: ['rotate', 'watermark', 'compress'],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
