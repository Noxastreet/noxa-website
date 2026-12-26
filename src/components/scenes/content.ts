export const siteLinks = (lang: "en" | "el") => {
  const local = (lang === 'el' ? '/el' : '');
  return {
    meets: local + '/meets',
    organizers: local + '/organizers',
    submit: local + '/meets/submit',
    app: local + '/app',
    privacy: '/privacy',
    terms: '/terms',
  };
};

export const support = 'support@noxastreetapp.com';
export const appStore = 'https://apps.apple.com/gr/app/id6811355257';
export const testflight = 'https://apps.apple.com/app/testflight/id899247664';
export const playLinks = [
  'https://groups.google.com/g/noxa-android-beta/about',
  'https://play.google.com/apps/testing/com.karaketidis.noxa',
  'https://play.google.com/store/apps/details?id=com.karaketidis.noxa',
];

export const copy = {
  el: {
    lang:'Γλώσσα', nav:'Πλοήγηση', home:'Αρχική NOXA', menu:'Μενού', close:'Κλείσιμο', skip:'Μετάβαση στο περιεχόμενο',
    meets:'Συναντήσεις', app:'Εφαρμογή', org:'Διοργανωτές',
    heading:['Πάμε', 'βόλτα;'], tagline:'Βρες την παρέα σου για την επόμενη διαδρομή.',
    place:'Σιθωνία, Χαλκιδική', locationHint:'Δες τη διαδρομή στη Σιθωνία με το Live Drive',
    join:'Κατέβασε το NOXA', find:'Δες συναντήσεις',
    driveTitle: ['Κανείς', 'δεν χάνεται.'], driveText:'Χωριστήκατε στη στροφή; Με το Live Drive βλέπεις την παρέα σου στον ίδιο χάρτη. Εσύ επιλέγεις ποιος βλέπει τη θέση σου.',
    demo:'Δείγμα διαδρομής', watch:'Αναπαραγωγή', pause:'Παύση', more:'Γνώρισε την εφαρμογή', you:'Εσύ',
    eventTitle:['Πού θα', 'βρεθούμε;'], eventText:'Από την πρώτη στάση για καφέ μέχρι τη βραδινή συνάντηση στο λιμάνι. Βρες πού δίνουν ραντεβού οι οδηγοί και οι μοτοσικλετιστές στην Ελλάδα, την Κύπρο και τη Γερμανία.',
    add:'Πρόσθεσε συνάντηση', playFilm:'Δες το βίντεο', film:'Συναντήσεις NOXA', movieAlt:'Αυτοκίνητα σε βραδινή συνάντηση', videoFallback:'Άνοιξε το βίντεο',
    hostTitle:'Φέρνεις την παρέα;', hostText:'Διοργανώνεις συνάντηση με τη λέσχη ή την επιχείρησή σου; Στείλε την ημερομηνία, το σημείο και την επίσημη ανακοίνωση. Η ομάδα του NOXA ελέγχει τα στοιχεία πριν από τη δημοσίευση.',
    how:'Οδηγός διοργανωτών', access:'Λήψη εφαρμογής', device:'Διάλεξε συσκευή', betaTitle:'Κατέβασε το NOXA.',
    iosPublicHint:'Το NOXA είναι διαθέσιμο στο App Store για iPhone.', downloadAppStore:'Λήψη στο App Store',
    iosHint:'Η έκδοση για iPhone λειτουργεί με πρόσκληση. Ζήτησέ τη με email και άνοιξέ τη στο TestFlight μόλις τη λάβεις.',
    request:'Ζήτησε πρόσκληση', mailBody:'Γεια σας! Θα ήθελα πρόσκληση για να δοκιμάσω την έκδοση του NOXA για iPhone. Ευχαριστώ!', installApple:'Κατέβασε το TestFlight',
    copyMail:'Αντιγραφή email', copied:'Το email αντιγράφηκε', manual:'Επίλεξε το email για αντιγραφή', androidHint:'Κλειστή δοκιμή Android. Χρησιμοποίησε τον ίδιο λογαριασμό Google και στα τρία βήματα. Η ενεργοποίηση μπορεί να πάρει λίγο χρόνο.',
    androidSteps:['Μπες στην ομάδα Google', 'Γίνε δοκιμαστής', 'Εγκατάστησε το NOXA'],
    privacy:'Απόρρητο', terms:'Όροι χρήσης', contact:'Επικοινωνία', up:'Επιστροφή στην αρχή',
  },
  en: {
    lang:'Language', nav:'Navigation', home:'NOXA home', menu:'Menu', close:'Close', skip:'Skip to content',
    meets:'Meets', app:'The app', org:'Organizers',
    heading:['Up for', 'a drive?'], tagline:'Find your crew for the next drive.',
    place:'Sithonia, Halkidiki', locationHint:'See the Sithonia route with Live Drive',
    join:'Get NOXA', find:'Explore meets',
    driveTitle:['Keep your', 'crew in sight.'], driveText:'Lost sight of each other around a bend? With Live Drive, you can see your crew on one map. You decide who sees your location.',
    demo:'Demo route', watch:'Play', pause:'Pause', more:'Discover the app', you:'You',
    eventTitle:['Where do', 'we meet?'], eventText:'From the first coffee stop to a night meet at the port, see where drivers and riders are getting together in Greece, Cyprus and Germany.',
    add:'Add a meet', playFilm:'Play the film', film:'NOXA meets', movieAlt:'Cars at a night meet', videoFallback:'Open the video',
    hostTitle:'Bringing the crew?', hostText:'Hosting a meet with your club or business? Send the date, location and official announcement. The NOXA team reviews the details before publishing.',
    how:'Organizer guide', access:'Get the app', device:'Choose your device', betaTitle:'Download NOXA.',
    iosPublicHint:'NOXA is available on the App Store for iPhone.', downloadAppStore:'Download on the App Store',
    iosHint:'The iPhone beta is by invitation. Request an invite by email, then open it in TestFlight when it arrives.',
    request:'Request an invite', mailBody:'Hi! I’d like an invitation to test NOXA on iPhone. Thank you!', installApple:'Get TestFlight',
    copyMail:'Copy email', copied:'Email copied', manual:'Select the address to copy it', androidHint:'Android closed beta. Use the same Google account for all three steps. It can take a little while for access to activate.',
    androidSteps:['Join the Google Group', 'Become a tester', 'Install NOXA'],
    privacy:'Privacy', terms:'Terms', contact:'Contact', up:'Back to top',
  },
};
