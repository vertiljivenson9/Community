export type Language = 'es' | 'fr';

interface Translations {
  [key: string]: string | Translations;
}

const translations: Record<Language, Translations> = {
  es: {
    // Auth
    'auth.welcome': 'Bienvenido a Community Hub',
    'auth.subtitle': 'Conecta con tu comunidad y comparte momentos',
    'auth.login': 'Iniciar sesión',
    'auth.register': 'Crear cuenta',
    'auth.email': 'Correo electrónico',
    'auth.password': 'Contraseña',
    'auth.confirmPassword': 'Confirmar contraseña',
    'auth.fullName': 'Nombre completo',
    'auth.birthDate': 'Fecha de nacimiento',
    'auth.ageRestriction': 'Debes tener al menos 16 años para registrarte',
    'auth.continueWithGoogle': 'Continuar con Google',
    'auth.continueWithEmail': 'O continúa con email',
    'auth.registerWithGoogle': 'Registrarse con Google',
    'auth.registerWithEmail': 'O regístrate con email',
    'auth.noAccount': '¿No tienes cuenta?',
    'auth.hasAccount': '¿Ya tienes cuenta?',
    'auth.registerFree': 'Regístrate gratis',
    'auth.loginHere': 'Inicia sesión',
    'auth.createAccount': 'Crear cuenta gratis',
    'auth.loggingIn': 'Iniciando sesión...',
    'auth.registering': 'Creando cuenta...',
    'auth.success': '¡Registro exitoso!',
    'auth.verifyEmail': 'Hemos enviado un correo de confirmación. Por favor, verifica tu cuenta.',
    'auth.goToLogin': 'Ir a iniciar sesión',
    'auth.ageError': 'Debes tener al menos 16 años para registrarte',
    'auth.passwordMismatch': 'Las contraseñas no coinciden',
    'auth.passwordLength': 'La contraseña debe tener al menos 6 caracteres',
    
    // Navigation
    'nav.communities': 'Comunidades',
    'nav.myCommunities': 'Mis comunidades',
    'nav.allCommunities': 'Todas las comunidades',
    'nav.profile': 'Mi perfil',
    'nav.settings': 'Ajustes',
    'nav.logout': 'Cerrar sesión',
    'nav.feed': 'Publicaciones',
    'nav.events': 'Eventos',
    'nav.polls': 'Encuestas',
    'nav.members': 'Miembros',
    'nav.explore': 'Explorar',
    'nav.back': 'Volver',
    
    // Communities
    'community.discover': 'Descubre Comunidades',
    'community.subtitle': 'Únete a comunidades existentes o crea la tuya propia. Conecta con personas que comparten tus intereses.',
    'community.create': 'Crear mi comunidad',
    'community.createNew': 'Crear nueva comunidad',
    'community.name': 'Nombre de la comunidad',
    'community.slug': 'URL única (slug)',
    'community.description': 'Descripción',
    'community.logo': 'Logo de la comunidad',
    'community.uploadLogo': 'Subir logo',
    'community.maxMembers': 'Máximo de miembros',
    'community.creating': 'Creando comunidad...',
    'community.join': 'Unirse',
    'community.leave': 'Salir',
    'community.enter': 'Entrar',
    'community.admin': 'Administrador',
    'community.moderator': 'Moderador',
    'community.member': 'Miembro',
    'community.noCommunities': 'No hay comunidades aún',
    'community.beFirst': 'Sé el primero en crear una comunidad',
    'community.notMember': 'Aún no eres miembro de ninguna comunidad',
    'community.joinOrCreate': 'Únete a una comunidad o crea la tuya propia',
    
    // Posts
    'post.create': 'Crear nueva publicación',
    'post.title': 'Título',
    'post.content': 'Contenido',
    'post.category': 'Categoría',
    'post.images': 'Agregar imágenes',
    'post.publish': 'Publicar',
    'post.publishing': 'Publicando...',
    'post.like': 'Me gusta',
    'post.reply': 'Responder',
    'post.replies': 'respuestas',
    'post.share': 'Compartir',
    'post.writeReply': 'Escribe una respuesta...',
    'post.noPosts': 'No hay publicaciones aún',
    'post.beFirst': '¡Sé el primero en compartir algo!',
    'post.welcome': '¡Bienvenido a',
    
    // Events
    'events.title': 'Eventos',
    'events.subtitle': 'Próximos eventos de la comunidad',
    'events.create': 'Crear evento',
    'events.noEvents': 'No hay eventos programados',
    'events.attend': 'Asistiré',
    'events.cancel': 'Cancelar',
    'events.confirmed': 'confirmados',
    'events.type.meetup': 'Encuentro',
    'events.type.webinar': 'Webinar',
    'events.type.workshop': 'Taller',
    'events.type.social': 'Social',
    
    // Polls
    'polls.title': 'Encuestas',
    'polls.subtitle': 'Vota y participa en decisiones',
    'polls.create': 'Nueva encuesta',
    'polls.noPolls': 'No hay encuestas activas',
    'polls.voted': 'Ya has votado en esta encuesta',
    'polls.multiple': 'Múltiple opción',
    'polls.anonymous': 'Anónima',
    'polls.votes': 'votos',
    
    // Profile
    'profile.title': 'Mi Perfil',
    'profile.subtitle': 'Gestiona tu información personal',
    'profile.about': 'Sobre mí',
    'profile.location': 'Ubicación',
    'profile.phone': 'Teléfono',
    'profile.age': 'años',
    'profile.edit': 'Editar perfil',
    'profile.save': 'Guardar',
    'profile.cancel': 'Cancelar',
    'profile.myImages': 'Mis imágenes',
    'profile.noImages': 'No has subido imágenes aún',
    'profile.imagesDesc': 'Las imágenes que subas en tus publicaciones aparecerán aquí',
    'profile.deleteImage': '¿Eliminar imagen?',
    'profile.deleteConfirm': 'Esta acción no se puede deshacer. La imagen se eliminará permanentemente.',
    'profile.deletePermanent': 'Eliminar permanentemente',
    
    // Settings
    'settings.title': 'Ajustes',
    'settings.theme': 'Tema',
    'settings.themeLight': 'Claro',
    'settings.themeDark': 'Oscuro',
    'settings.language': 'Idioma',
    'settings.languageEs': 'Español',
    'settings.languageFr': 'Français',
    'settings.themes': 'Tienda de temas',
    'settings.about': 'Acerca de',
    'settings.version': 'Versión 1.0.0',
    'settings.developer': 'Desarrollador',
    'settings.author': 'Vertil Jivenson',
    'settings.rights': 'Todos los derechos reservados',
    'settings.year': '2026',
    'settings.support': 'Apoyar el proyecto',
    'settings.donate': 'Donar vía PayPal',
    
    // Theme Store
    'theme.store': 'Tienda de Temas',
    'theme.free': 'Gratis',
    'theme.premium': 'Premium',
    'theme.locked': 'Bloqueado',
    'theme.unlocked': 'Desbloqueado',
    'theme.active': 'Activo',
    'theme.select': 'Seleccionar',
    'theme.buy': 'Comprar',
    'theme.unlockCode': 'Código de desbloqueo',
    'theme.enterCode': 'Ingresa el código para desbloquear temas premium',
    'theme.codePlaceholder': 'Código de acceso',
    'theme.verify': 'Verificar',
    'theme.code2002': 'Código 2002 verificado. Puedes crear temas personalizados.',
    'theme.invalidCode': 'Código inválido',
    'theme.createCustom': 'Crear tema personalizado',
    'theme.customName': 'Nombre del tema',
    'theme.customPrimary': 'Color primario',
    'theme.customSecondary': 'Color secundario',
    'theme.customAccent': 'Color de acento',
    'theme.saveTheme': 'Guardar tema',
    
    // Loading
    'loading': 'Cargando...',
    'loading.communities': 'Cargando comunidades...',
    'loading.posts': 'Cargando publicaciones...',
    'loading.events': 'Cargando eventos...',
    'loading.polls': 'Cargando encuestas...',
    
    // Errors
    'error.generic': 'Ha ocurrido un error',
    'error.retry': 'Intentar de nuevo',
    'error.upload': 'Error al subir la imagen',
    'error.createCommunity': 'Error al crear la comunidad',
  },
  fr: {
    // Auth
    'auth.welcome': 'Bienvenue sur Community Hub',
    'auth.subtitle': 'Connectez-vous avec votre communauté et partagez des moments',
    'auth.login': 'Se connecter',
    'auth.register': 'Créer un compte',
    'auth.email': 'Adresse e-mail',
    'auth.password': 'Mot de passe',
    'auth.confirmPassword': 'Confirmer le mot de passe',
    'auth.fullName': 'Nom complet',
    'auth.birthDate': 'Date de naissance',
    'auth.ageRestriction': 'Vous devez avoir au moins 16 ans pour vous inscrire',
    'auth.continueWithGoogle': 'Continuer avec Google',
    'auth.continueWithEmail': 'Ou continuer avec e-mail',
    'auth.registerWithGoogle': "S'inscrire avec Google",
    'auth.registerWithEmail': "Ou s'inscrire avec e-mail",
    'auth.noAccount': 'Vous n\'avez pas de compte?',
    'auth.hasAccount': 'Vous avez déjà un compte?',
    'auth.registerFree': 'Inscrivez-vous gratuitement',
    'auth.loginHere': 'Connectez-vous ici',
    'auth.createAccount': 'Créer un compte gratuit',
    'auth.loggingIn': 'Connexion en cours...',
    'auth.registering': 'Création du compte...',
    'auth.success': 'Inscription réussie!',
    'auth.verifyEmail': 'Nous avons envoyé un e-mail de confirmation. Veuillez vérifier votre compte.',
    'auth.goToLogin': 'Aller à la connexion',
    'auth.ageError': 'Vous devez avoir au moins 16 ans pour vous inscrire',
    'auth.passwordMismatch': 'Les mots de passe ne correspondent pas',
    'auth.passwordLength': 'Le mot de passe doit contenir au moins 6 caractères',
    
    // Navigation
    'nav.communities': 'Communautés',
    'nav.myCommunities': 'Mes communautés',
    'nav.allCommunities': 'Toutes les communautés',
    'nav.profile': 'Mon profil',
    'nav.settings': 'Paramètres',
    'nav.logout': 'Se déconnecter',
    'nav.feed': 'Publications',
    'nav.events': 'Événements',
    'nav.polls': 'Sondages',
    'nav.members': 'Membres',
    'nav.explore': 'Explorer',
    'nav.back': 'Retour',
    
    // Communities
    'community.discover': 'Découvrez les Communautés',
    'community.subtitle': 'Rejoignez des communautés existantes ou créez la vôtre. Connectez-vous avec des personnes partageant vos intérêts.',
    'community.create': 'Créer ma communauté',
    'community.createNew': 'Créer une nouvelle communauté',
    'community.name': 'Nom de la communauté',
    'community.slug': 'URL unique (slug)',
    'community.description': 'Description',
    'community.logo': 'Logo de la communauté',
    'community.uploadLogo': 'Télécharger le logo',
    'community.maxMembers': 'Nombre maximum de membres',
    'community.creating': 'Création de la communauté...',
    'community.join': 'Rejoindre',
    'community.leave': 'Quitter',
    'community.enter': 'Entrer',
    'community.admin': 'Administrateur',
    'community.moderator': 'Modérateur',
    'community.member': 'Membre',
    'community.noCommunities': 'Il n\'y a pas encore de communautés',
    'community.beFirst': 'Soyez le premier à créer une communauté',
    'community.notMember': 'Vous n\'êtes pas encore membre d\'une communauté',
    'community.joinOrCreate': 'Rejoignez une communauté ou créez la vôtre',
    
    // Posts
    'post.create': 'Créer une nouvelle publication',
    'post.title': 'Titre',
    'post.content': 'Contenu',
    'post.category': 'Catégorie',
    'post.images': 'Ajouter des images',
    'post.publish': 'Publier',
    'post.publishing': 'Publication en cours...',
    'post.like': 'J\'aime',
    'post.reply': 'Répondre',
    'post.replies': 'réponses',
    'post.share': 'Partager',
    'post.writeReply': 'Écrivez une réponse...',
    'post.noPosts': 'Il n\'y a pas encore de publications',
    'post.beFirst': 'Soyez le premier à partager quelque chose!',
    'post.welcome': 'Bienvenue à',
    
    // Events
    'events.title': 'Événements',
    'events.subtitle': 'Prochains événements de la communauté',
    'events.create': 'Créer un événement',
    'events.noEvents': 'Aucun événement programmé',
    'events.attend': 'Je participerai',
    'events.cancel': 'Annuler',
    'events.confirmed': 'confirmés',
    'events.type.meetup': 'Rencontre',
    'events.type.webinar': 'Webinaire',
    'events.type.workshop': 'Atelier',
    'events.type.social': 'Social',
    
    // Polls
    'polls.title': 'Sondages',
    'polls.subtitle': 'Votez et participez aux décisions',
    'polls.create': 'Nouveau sondage',
    'polls.noPolls': 'Aucun sondage actif',
    'polls.voted': 'Vous avez déjà voté dans ce sondage',
    'polls.multiple': 'Choix multiple',
    'polls.anonymous': 'Anonyme',
    'polls.votes': 'votes',
    
    // Profile
    'profile.title': 'Mon Profil',
    'profile.subtitle': 'Gérez vos informations personnelles',
    'profile.about': 'À propos de moi',
    'profile.location': 'Emplacement',
    'profile.phone': 'Téléphone',
    'profile.age': 'ans',
    'profile.edit': 'Modifier le profil',
    'profile.save': 'Enregistrer',
    'profile.cancel': 'Annuler',
    'profile.myImages': 'Mes images',
    'profile.noImages': 'Vous n\'avez pas encore téléchargé d\'images',
    'profile.imagesDesc': 'Les images que vous téléchargez dans vos publications apparaîtront ici',
    'profile.deleteImage': 'Supprimer l\'image?',
    'profile.deleteConfirm': 'Cette action ne peut pas être annulée. L\'image sera supprimée définitivement.',
    'profile.deletePermanent': 'Supprimer définitivement',
    
    // Settings
    'settings.title': 'Paramètres',
    'settings.theme': 'Thème',
    'settings.themeLight': 'Clair',
    'settings.themeDark': 'Sombre',
    'settings.language': 'Langue',
    'settings.languageEs': 'Español',
    'settings.languageFr': 'Français',
    'settings.themes': 'Boutique de thèmes',
    'settings.about': 'À propos',
    'settings.version': 'Version 1.0.0',
    'settings.developer': 'Développeur',
    'settings.author': 'Vertil Jivenson',
    'settings.rights': 'Tous droits réservés',
    'settings.year': '2026',
    'settings.support': 'Soutenir le projet',
    'settings.donate': 'Faire un don via PayPal',
    
    // Theme Store
    'theme.store': 'Boutique de Thèmes',
    'theme.free': 'Gratuit',
    'theme.premium': 'Premium',
    'theme.locked': 'Verrouillé',
    'theme.unlocked': 'Déverrouillé',
    'theme.active': 'Actif',
    'theme.select': 'Sélectionner',
    'theme.buy': 'Acheter',
    'theme.unlockCode': 'Code de déverrouillage',
    'theme.enterCode': 'Entrez le code pour déverrouiller les thèmes premium',
    'theme.codePlaceholder': 'Code d\'accès',
    'theme.verify': 'Vérifier',
    'theme.code2002': 'Code 2002 vérifié. Vous pouvez créer des thèmes personnalisés.',
    'theme.invalidCode': 'Code invalide',
    'theme.createCustom': 'Créer un thème personnalisé',
    'theme.customName': 'Nom du thème',
    'theme.customPrimary': 'Couleur principale',
    'theme.customSecondary': 'Couleur secondaire',
    'theme.customAccent': 'Couleur d\'accent',
    'theme.saveTheme': 'Enregistrer le thème',
    
    // Loading
    'loading': 'Chargement...',
    'loading.communities': 'Chargement des communautés...',
    'loading.posts': 'Chargement des publications...',
    'loading.events': 'Chargement des événements...',
    'loading.polls': 'Chargement des sondages...',
    
    // Errors
    'error.generic': 'Une erreur s\'est produite',
    'error.retry': 'Réessayer',
    'error.upload': 'Erreur lors du téléchargement de l\'image',
    'error.createCommunity': 'Erreur lors de la création de la communauté',
  }
};

class I18n {
  private currentLang: Language = 'es';
  private listeners: ((lang: Language) => void)[] = [];

  constructor() {
    // Load saved language from localStorage
    const saved = localStorage.getItem('community-hub-language') as Language;
    if (saved && (saved === 'es' || saved === 'fr')) {
      this.currentLang = saved;
    }
  }

  getLanguage(): Language {
    return this.currentLang;
  }

  setLanguage(lang: Language) {
    this.currentLang = lang;
    localStorage.setItem('community-hub-language', lang);
    this.listeners.forEach(cb => cb(lang));
  }

  subscribe(callback: (lang: Language) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  t(key: string): string {
    const keys = key.split('.');
    let value: any = translations[this.currentLang];
    
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    return typeof value === 'string' ? value : key;
  }
}

export const i18n = new I18n();

// React hook for translations
import { useState, useEffect } from 'react';

export function useTranslation() {
  const [lang, setLang] = useState<Language>(i18n.getLanguage());
  
  useEffect(() => {
    return i18n.subscribe(setLang);
  }, []);
  
  const t = (key: string) => i18n.t(key);
  const changeLanguage = (newLang: Language) => i18n.setLanguage(newLang);
  
  return { t, lang, changeLanguage };
}
