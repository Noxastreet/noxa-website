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

export const copy = {
  el: {
    lang:'Γλώσσα', nav:'Πλοήγηση', home:'Αρχική NOXA', menu:'Μενού', close:'Κλείσιμο', skip:'Μετάβαση στο περιεχόμενο',
    meets:'Συναντήσεις', app:'Εφαρμογή', org:'Διοργανωτές',
    heading:['Πάμε', 'βόλτα;'], tagline:'Βρες συναντήσεις και δες την παρέα σου στον χάρτη.',
    place:'Σιθωνία, Χαλκιδική',
    download:'Λήψη από το App Store', find:'Δες συναντήσεις',
    driveTitle: ['Κανείς', 'δεν χάνεται.'], driveText:'Χωριστήκατε στη στροφή; Με το Live Drive βλέπεις την παρέα σου στον ίδιο χάρτη. Εσύ επιλέγεις ποιος βλέπει τη θέση σου.',
    demo:'Δείγμα διαδρομής', watch:'Αναπαραγωγή', pause:'Παύση', more:'Γνώρισε την εφαρμογή', you:'Εσύ',
    eventTitle:['Πού θα', 'βρεθούμε;'], eventText:'Από την πρώτη στάση για καφέ μέχρι τη βραδινή συνάντηση στο λιμάνι. Βρες πού δίνουν ραντεβού οι οδηγοί και οι μοτοσικλετιστές στην Ελλάδα, την Κύπρο και τη Γερμανία.',
    add:'Πρόσθεσε συνάντηση', playFilm:'Δες το βίντεο', film:'Συναντήσεις NOXA', movieAlt:'Αυτοκίνητα σε βραδινή συνάντηση', videoFallback:'Άνοιξε το βίντεο',
    hostTitle:'Φέρνεις την παρέα;', hostText:'Διοργανώνεις συνάντηση με τη λέσχη ή την επιχείρησή σου; Στείλε την ημερομηνία, το σημείο και την επίσημη ανακοίνωση. Η ομάδα του NOXA ελέγχει τα στοιχεία πριν από τη δημοσίευση.',
    how:'Οδηγός διοργανωτών', free:'Δωρεάν για iPhone', scan:'Σκάναρε με το iPhone σου για να ανοίξεις το App Store.',
    installTitle:'Η επόμενη βόλτα ξεκινά εδώ.', installText:'Διάλεξε συνάντηση, φτιάξε την παρέα σου και ξεκινήστε μαζί με το NOXA.',
    betaTitle:'Δοκίμασε το NOXA σε Android.', android:'Android beta',
    androidHint:'Χρησιμοποίησε τον ίδιο λογαριασμό Google και στα τρία βήματα. Η ενεργοποίηση μπορεί να πάρει λίγο χρόνο.',
    androidSteps:['Μπες στην ομάδα Google', 'Γίνε δοκιμαστής', 'Εγκατάστησε το NOXA'],
    privacy:'Απόρρητο', terms:'Όροι χρήσης', contact:'Επικοινωνία', up:'Επιστροφή στην αρχή',
  },
  en: {
    lang:'Language', nav:'Navigation', home:'NOXA home', menu:'Menu', close:'Close', skip:'Skip to content',
    meets:'Meets', app:'The app', org:'Organizers',
    heading:['Up for', 'a drive?'], tagline:'Find a meet. See your crew on the map.',
    place:'Sithonia, Halkidiki',
    download:'Download on the App Store', find:'Explore meets',
    driveTitle:['Keep your', 'crew in sight.'], driveText:'Lost sight of each other around a bend? With Live Drive, you can see your crew on one map. You decide who sees your location.',
    demo:'Demo route', watch:'Play', pause:'Pause', more:'Discover the app', you:'You',
    eventTitle:['Where do', 'we meet?'], eventText:'From the first coffee stop to a night meet at the port, see where drivers and riders are getting together in Greece, Cyprus and Germany.',
    add:'Add a meet', playFilm:'Play the film', film:'NOXA meets', movieAlt:'Cars at a night meet', videoFallback:'Open the video',
    hostTitle:'Bringing the crew?', hostText:'Hosting a meet with your club or business? Send the date, location and official announcement. The NOXA team reviews the details before publishing.',
    how:'Organizer guide', free:'Free for iPhone', scan:'Scan with your iPhone to open the App Store.',
    installTitle:'Your next drive starts here.', installText:'Pick a meet, get your crew together and head out with NOXA.',
    betaTitle:'Test NOXA on Android.', android:'Android beta',
    androidHint:'Use the same Google account for all three steps. It can take a little while for access to activate.',
    androidSteps:['Join the Google Group', 'Become a tester', 'Install NOXA'],
    privacy:'Privacy', terms:'Terms', contact:'Contact', up:'Back to top',
  },
};
