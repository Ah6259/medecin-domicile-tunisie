/* Mots propres au service « médecin à domicile » (moteur § 99, 21/12/2026) : formulaire.js est COMMUN à toutes les plateformes ;
   ici seulement ce qui change (titre du message, bouton, phrases sur la carte, qui rappelle). */
window.SERVICE_TEXTES = {
  fr: {
    titre: "Demande de médecin à domicile (tbib)",
    etapes: ["1. nom et téléphone (8 chiffres)", "2. le motif et le moment", "3. où (carte ou adresse)"],
    bOk: "✓ Demander un médecin à domicile",
    touche: "Touchez la carte à l'endroit de la visite.",
    merci: function (n) { return "Merci, " + n + " ! Votre demande est prête dans WhatsApp : appuyez sur « Envoyer ». Un médecin vous appelle dans les 15 minutes pour confirmer sa visite."; },
    eEtapes: ["WhatsApp s'ouvre tout seul dans quelques secondes, avec le message déjà écrit.", "Appuyez sur la flèche verte « Envoyer », en bas à droite.", "Un médecin vous appelle dans les 15 minutes pour confirmer sa visite. Si personne n'est disponible, nous vous prévenons sur WhatsApp."]
  },
  ar: {
    titre: "طلب طبيب في المنزل",
    etapes: ["1. الاسم والهاتف", "2. سبب الزيارة والوقت", "3. المكان (خريطة أو عنوان)"],
    bOk: "✓ اطلب طبيبا في المنزل",
    touche: "اضغط على الخريطة في مكان الزيارة.",
    merci: function (n) { return "شكرا " + n + "! طلبك جاهز في واتساب: اضغط «إرسال». طبيب يتصل بك في غضون 15 دقيقة لتأكيد زيارته."; },
    eEtapes: ["واتساب يفتح وحده بعد ثوان، والرسالة مكتوبة مسبقا.", "اضغط على السهم الأخضر «إرسال» أسفل الشاشة.", "طبيب يتصل بك في غضون 15 دقيقة لتأكيد زيارته. إذا لم يكن أحد متاحا، نعلمك على واتساب."]
  }
};
