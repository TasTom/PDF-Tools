import type { Metadata } from 'next';

import LegalPage from '@/components/LegalPage';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Conditions générales d’utilisation',
  description:
    'Conditions générales d’utilisation de Warult PDF : compte gratuit, quota quotidien, usage acceptable des fichiers PDF et responsabilités.',
  alternates: { canonical: `${SITE_URL}/cgu` },
};

export default function CguPage() {
  return (
    <LegalPage title="Conditions générales d’utilisation">
      <section>
        <h2>1. Objet</h2>
        <p className="mt-2">
          Les présentes conditions régissent l’utilisation de Warult PDF, site accessible à l’adresse{' '}
          <strong className="text-ink">pdf.warult-tools.com</strong>, qui propose dix outils de traitement de
          fichiers PDF. L’utilisation du service vaut acceptation des présentes conditions.
        </p>
      </section>

      <section>
        <h2>2. Compte et quota</h2>
        <p className="mt-2">
          L’accès aux outils nécessite la création d’un compte gratuit (email et mot de passe, ou connexion
          via Google). Vous vous engagez à fournir des informations exactes et à garder vos identifiants
          confidentiels ; toute action effectuée depuis votre compte vous est imputable.
        </p>
        <p className="mt-2">
          Chaque opération est décomptée dans un <strong className="text-ink">quota quotidien</strong> propre
          au compte, réinitialisé chaque jour et affiché dans l’interface et sur la page Mon compte. Le quota
          est global : il ne dépend pas de l’outil utilisé. Le service est gratuit et sans abonnement ; il est
          interdit de contourner le quota ou les limitations techniques (création de comptes multiples,
          automatisation abusive, etc.).
        </p>
      </section>

      <section>
        <h2>3. Utilisation acceptable</h2>
        <ul className="mt-2">
          <li>N’envoyez que des documents que vous avez le droit de traiter.</li>
          <li>
            Sont interdits les contenus illicites, malveillants, les fichiers corrompus volontairement ou
            destinés à perturber le service, ainsi que toute tentative d’intrusion ou de contournement des
            mesures de sécurité.
          </li>
          <li>
            Toute utilisation automatisée ou massive des API doit faire l’objet d’un accord préalable écrit.
          </li>
          <li>
            Les limites de taille et de nombre de fichiers indiquées par le service s’appliquent à chaque
            opération.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Fichiers et confidentialité</h2>
        <p className="mt-2">
          Vos fichiers restent votre propriété. Le service agit comme un outil technique : vous seul
          choisissez les documents à envoyer et l’usage du résultat. Les fichiers sont traités le temps de
          l’opération puis supprimés ; ils ne sont ni conservés, ni revendus, ni utilisés à d’autres fins.
          Conservez toujours une copie de vos documents originaux : le service ne peut pas être utilisé comme
          sauvegarde.
        </p>
      </section>

      <section>
        <h2>5. Disponibilité et évolutions</h2>
        <p className="mt-2">
          Le service est fourni gratuitement et « en l’état », sans garantie de disponibilité continue ni
          d’absence d’erreur. Les outils, limites, fonctionnalités et présentes conditions peuvent évoluer ;
          la date de mise à jour ci-dessus fait foi. Une interruption temporaire peut survenir pour
          maintenance ou en cas d’incident chez les hébergeurs.
        </p>
      </section>

      <section>
        <h2>6. Responsabilité</h2>
        <p className="mt-2">
          Dans les limites permises par la loi, l’éditeur ne peut être tenu responsable des dommages
          indirects, pertes de données ou préjudices résultant de l’utilisation ou de l’impossibilité
          d’utiliser le service. Le résultat d’une opération (compression, conversion, filigrane, etc.)
          dépend du document fourni et doit être vérifié avant tout usage important. Aucune clause n’exclut la
          responsabilité légale obligatoire de l’éditeur.
        </p>
      </section>

      <section>
        <h2>7. Suspension et résiliation</h2>
        <p className="mt-2">
          En cas de manquement aux présentes conditions, le compte peut être suspendu ou désactivé. Vous
          pouvez demander la suppression de votre compte à tout moment en écrivant à{' '}
          <a href="mailto:tomtas18@gmail.com">tomtas18@gmail.com</a>.
        </p>
      </section>

      <section>
        <h2>8. Droit applicable</h2>
        <p className="mt-2">
          Les présentes conditions sont régies par le droit français. En cas de litige, une solution amiable
          sera recherchée en priorité via l’adresse de contact ; à défaut, les tribunaux compétents
          statueront.
        </p>
      </section>
    </LegalPage>
  );
}
