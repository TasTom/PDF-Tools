import type { Metadata } from 'next';

import LegalPage from '@/components/LegalPage';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description:
    'Mentions légales de Warult PDF (pdf.warult-tools.com) : éditeur, hébergeurs, propriété intellectuelle et conditions d’utilisation du service.',
  alternates: { canonical: `${SITE_URL}/mentions-legales` },
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales">
      <section>
        <h2>1. Éditeur du site</h2>
        <p className="mt-2">
          Le site <strong className="text-ink">pdf.warult-tools.com</strong>, édité sous le nom{' '}
          <strong className="text-ink">Warult PDF</strong>, est un projet personnel de :
        </p>
        <ul className="mt-2">
          <li>
            <strong className="text-ink">Tom Tas</strong>, développeur indépendant
          </li>
          <li>Saint-Dié-des-Vosges (88100), France</li>
          <li>
            Contact :{' '}
            <a href="mailto:tomtas18@gmail.com">tomtas18@gmail.com</a>
          </li>
        </ul>
        <p className="mt-2">
          Responsable de la publication : Tom Tas. Le site est hébergé et exploité à titre personnel, sans
          société commerciale.
        </p>
      </section>

      <section>
        <h2>2. Hébergement</h2>
        <ul className="mt-2">
          <li>
            <strong className="text-ink">Vercel Inc.</strong> — hébergement du site web (États-Unis) ·{' '}
            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
              vercel.com
            </a>
          </li>
          <li>
            <strong className="text-ink">Hugging Face, Inc.</strong> — hébergement du service de traitement
            des PDF (États-Unis) ·{' '}
            <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer">
              huggingface.co
            </a>
          </li>
          <li>
            <strong className="text-ink">Neon, Inc.</strong> — hébergement de la base de données des comptes
            (États-Unis) ·{' '}
            <a href="https://neon.tech" target="_blank" rel="noopener noreferrer">
              neon.tech
            </a>
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Services proposés</h2>
        <p className="mt-2">
          Warult PDF propose dix outils gratuits de traitement de fichiers PDF : fusion, découpage,
          compression, conversion en images, assemblage d’images en PDF, protection et déverrouillage par mot
          de passe, filigrane, rotation et recadrage.
        </p>
        <p className="mt-2">
          Chaque opération est décomptée dans un quota quotidien, ce qui suppose un compte. Les fichiers
          envoyés sont traités le temps de l’opération puis supprimés : ils ne sont ni conservés, ni revendus.
        </p>
      </section>

      <section>
        <h2>4. Propriété intellectuelle</h2>
        <p className="mt-2">
          L’ensemble des éléments du site (textes, graphismes, schémas, icônes, interface, code et marque
          Warult PDF) est la propriété exclusive de Tom Tas, sauf mention contraire. Toute reproduction ou
          représentation, totale ou partielle, sans autorisation écrite préalable est interdite.
        </p>
        <p className="mt-2">
          Les fichiers que vous envoyez restent votre propriété. L’éditeur ne revendique aucun droit sur leur
          contenu ni sur les documents produits.
        </p>
      </section>

      <section>
        <h2>5. Responsabilité</h2>
        <p className="mt-2">
          Les outils sont fournis « en l’état », sans garantie d’absence d’interruption ou d’erreur. Les
          limites de taille et de nombre de fichiers affichées par le service s’appliquent. Conservez toujours
          une copie de vos documents originaux : l’éditeur ne peut être tenu responsable d’une perte de
          données résultant de l’utilisation du service.
        </p>
        <p className="mt-2">
          Les liens vers des sites tiers (Warult Image, studio, portfolio) sont fournis à titre informatif ;
          l’éditeur n’est pas responsable de leur contenu.
        </p>
      </section>

      <section>
        <h2>6. Droit applicable</h2>
        <p className="mt-2">
          Les présentes mentions sont soumises au droit français. En cas de difficulté, contactez d’abord
          l’éditeur à <a href="mailto:tomtas18@gmail.com">tomtas18@gmail.com</a> pour trouver une solution
          amiable ; à défaut, les tribunaux compétents statueront.
        </p>
      </section>
    </LegalPage>
  );
}
