import type { Locale } from "@/i18n/config";

/**
 * The few words on the "not found" and "something went wrong" pages. They run in the
 * browser, so they live here instead of in the full catalogues, which would add every
 * translation to every page's JavaScript.
 */
type SystemText = {
  notFoundTitle: string;
  notFoundBody: string;
  home: string;
  errorTitle: string;
  errorBody: string;
  retry: string;
};

const text: Record<Locale, SystemText> = {
  en: {
    notFoundTitle: "This page does not exist",
    notFoundBody: "The address may be mistyped, or the page has moved.",
    home: "Go to the home page",
    errorTitle: "Something went wrong",
    errorBody: "This page could not be shown. Try again; if it keeps happening, come back a little later.",
    retry: "Try again",
  },
  fr: {
    notFoundTitle: "Cette page n’existe pas",
    notFoundBody: "L’adresse est peut-être mal saisie, ou la page a été déplacée.",
    home: "Aller à l’accueil",
    errorTitle: "Une erreur est survenue",
    errorBody: "Cette page n’a pas pu s’afficher. Réessayez ; si le problème persiste, revenez un peu plus tard.",
    retry: "Réessayer",
  },
  de: {
    notFoundTitle: "Diese Seite gibt es nicht",
    notFoundBody: "Die Adresse ist vielleicht falsch geschrieben, oder die Seite ist umgezogen.",
    home: "Zur Startseite",
    errorTitle: "Etwas ist schiefgelaufen",
    errorBody: "Diese Seite konnte nicht angezeigt werden. Versuchen Sie es erneut; passiert es weiter, kommen Sie etwas später wieder.",
    retry: "Erneut versuchen",
  },
  es: {
    notFoundTitle: "Esta página no existe",
    notFoundBody: "Puede que la dirección esté mal escrita o que la página se haya movido.",
    home: "Ir a la página de inicio",
    errorTitle: "Algo salió mal",
    errorBody: "No se pudo mostrar esta página. Inténtalo de nuevo; si sigue pasando, vuelve un poco más tarde.",
    retry: "Intentar de nuevo",
  },
  pt: {
    notFoundTitle: "Esta página não existe",
    notFoundBody: "O endereço pode estar digitado errado, ou a página mudou de lugar.",
    home: "Ir para a página inicial",
    errorTitle: "Algo deu errado",
    errorBody: "Não foi possível mostrar esta página. Tente de novo; se continuar acontecendo, volte um pouco mais tarde.",
    retry: "Tentar de novo",
  },
  zh: {
    notFoundTitle: "此页面不存在",
    notFoundBody: "地址可能输入有误，或者页面已经移动。",
    home: "返回首页",
    errorTitle: "出了点问题",
    errorBody: "此页面无法显示。请重试；如果问题持续，请稍后再来。",
    retry: "重试",
  },
  hi: {
    notFoundTitle: "यह पेज मौजूद नहीं है",
    notFoundBody: "हो सकता है पता गलत लिखा गया हो, या पेज कहीं और चला गया हो।",
    home: "होम पेज पर जाएँ",
    errorTitle: "कुछ गड़बड़ हो गई",
    errorBody: "यह पेज दिखाया नहीं जा सका। फिर से कोशिश करें; अगर ऐसा होता रहे, तो थोड़ी देर बाद आएँ।",
    retry: "फिर से कोशिश करें",
  },
  it: {
    notFoundTitle: "Questa pagina non esiste",
    notFoundBody: "L’indirizzo potrebbe essere sbagliato, oppure la pagina è stata spostata.",
    home: "Vai alla home",
    errorTitle: "Qualcosa è andato storto",
    errorBody: "Non è stato possibile mostrare questa pagina. Riprova; se continua a succedere, torna un po’ più tardi.",
    retry: "Riprova",
  },
  ja: {
    notFoundTitle: "このページは存在しません",
    notFoundBody: "アドレスが間違っているか、ページが移動した可能性があります。",
    home: "ホームへ戻る",
    errorTitle: "問題が発生しました",
    errorBody: "このページを表示できませんでした。もう一度お試しください。繰り返し起こる場合は、しばらくしてから再度アクセスしてください。",
    retry: "再試行",
  },
};

export function systemText(lang: Locale): SystemText {
  return text[lang];
}
