import type { Metadata } from 'next';

import LegalPage from '@/components/LegalPage';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    'Politique de confidentialité de Warult PDF : données de compte, quota, fichiers PDF non conservés, sous-traitants et droits RGPD.',
  alternates: { canonical: `${SITE_URL}/politique-de-confidentialite` },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité">
      <section>
        <h2>1. Responsable du traitement</h2>
        <p className="mt-2">
          Le responsable du traitement est <strong className="text-ink">Tom Tas</strong>, éditeur de Warult
          PDF, Saint-Dié-des-Vosges (88100), France. Pour toute question ou pour exercer vos droits :{' '}
          <a href="mailto:tomtas18@gmail.com">tomtas18@gmail.com</a>.
        </p>
      </section>

      <section>
        <h2>2. Données traitées</h2>
        <ul className="mt-2">
          <li>
            <strong className="text-ink">Compte</strong> : adresse email, nom d’utilisateur, mot de passe
            stocké sous forme de condensat (hash), méthode de connexion, date de création et, en cas de
            connexion Google, identifiant de compte Google associé.
          </li>
          <li>
            <strong className="text-ink">Quota</strong> : nombre d’opérations effectuées dans la journée,
            associé à votre compte, remis à zéro chaque jour.
          </li>
          <li>
            <strong className="text-ink">Sécurité</strong> : adresse IP utilisée temporairement pour la
            limitation de débit et la protection contre les abus, ainsi que les journaux techniques de nos
            hébergeurs.
          </li>
          <li>
            <strong className="text-ink">Fichiers envoyés</strong> : traités le temps de l’opération, en
            mémoire ou dans un espace temporaire, puis supprimés immédiatement. Aucun fichier n’est conservé
            après le traitement, ni son contenu, ni une copie du résultat.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Finalités et bases légales</h2>
        <ul className="mt-2">
          <li>Fournir le service et rattacher chaque opération à un quota : exécution des conditions d’utilisation.</li>
          <li>Authentifier les utilisateurs et sécuriser les comptes : exécution du contrat et intérêt légitime.</li>
          <li>Prévenir les abus, la surcharge et les attaques : intérêt légitime à la sécurité du service.</li>
          <li>Répondre aux demandes de support : intérêt légitime et consentement lorsque cela s’applique.</li>
          <li>Connexion via Google : consentement exprimé lors de l’autorisation donnée à Google.</li>
        </ul>
      </section>

      <section>
        <h2>4. Destinataires et sous-traitants</h2>
        <p className="mt-2">
          Vos données ne sont ni vendues ni cédées à des tiers. Elles sont hébergées par les prestataires
          suivants, qui agissent sur instruction et pour les seuls besoins du service :
        </p>
        <ul className="mt-2">
          <li>
            <strong className="text-ink">Vercel Inc.</strong> (États-Unis) : hébergement du site web et
            journaux techniques.
          </li>
          <li>
            <strong className="text-ink">Hugging Face, Inc.</strong> (États-Unis) : hébergement du service
            de traitement des PDF.
          </li>
          <li>
            <strong className="text-ink">Neon, Inc.</strong> (États-Unis) : hébergement de la base de
            données des comptes et des quotas.
          </li>
          <li>
            <strong className="text-ink">Google LLC</strong> : uniquement si vous choisissez la connexion
            Google, pour vérifier votre identité.
          </li>
        </ul>
        <p className="mt-2">
          Ces prestataires sont établis hors de l’Union européenne ; les transferts sont encadrés par les
          garanties appropriées prévues par le RGPD (clauses contractuelles types ou mécanisme équivalent).
        </p>
      </section>

      <section>
        <h2>5. Durées de conservation</h2>
        <ul className="mt-2">
          <li>Compte et profil : jusqu’à la suppression du compte, sur demande à l’adresse de contact.</li>
          <li>Compteur quotidien : réinitialisé chaque jour.</li>
          <li>Fichiers envoyés : supprimés dès la fin de l’opération.</li>
          <li>Journaux de sécurité et de limitation de débit : durée technique courte, limitée à la protection du service.</li>
        </ul>
      </section>

      <section>
        <h2>6. Cookies et stockage local</h2>
        <p className="mt-2">
          Warult PDF n’utilise <strong className="text-ink">aucun cookie publicitaire ni traceur</strong> et
          ne diffuse pas de publicité. Votre navigateur conserve uniquement un jeton de session dans le
          stockage local (<code>pdf-tools-token</code>) lorsque vous vous connectez ; il sert à vous
          authentifier auprès de l’API et est effacé à la déconnexion.
        </p>
        <p className="mt-2">Aucun outil de mesure d’audience tiers n’est chargé sur ce site.</p>
      </section>

      <section>
        <h2>7. Vos droits</h2>
        <p className="mt-2">
          Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement, de
          limitation, d’opposition et de portabilité de vos données. Vous pouvez les exercer en écrivant à{' '}
          <a href="mailto:tomtas18@gmail.com">tomtas18@gmail.com</a>. La suppression de votre compte entraîne
          l’effacement de son profil et de son quota. Vous pouvez également introduire une réclamation auprès
          de la CNIL :{' '}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
            cnil.fr
          </a>
          .
        </p>
      </section>

      <section>
        <h2>8. Sécurité</h2>
        <p className="mt-2">
          Le site est servi exclusivement en HTTPS. Les mots de passe sont stockés sous forme de condensats
          (bcrypt) et ne sont jamais accessibles en clair. Les accès à la base de données et aux services
          d’hébergement sont restreints. Malgré ces mesures, aucun service ne peut garantir une sécurité
          absolue ; signalez toute anomalie à l’adresse de contact.
        </p>
      </section>
    </LegalPage>
  );
}
