import { ArrowDown } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import Image from "next/image";
import type { Locale } from "@/i18n/landing-copy";
import { Chrome, Footer } from "../scenes/Coast";
import { copy, siteLinks } from "../scenes/content";

const steps={
  el:[
    ["Πριν στείλεις τη συνάντηση","Αν εκπροσωπείς λέσχη ή επιχείρηση, ετοίμασε τον τίτλο, την ημερομηνία, την ώρα και το ακριβές σημείο στην Ελλάδα. Πρόσθεσε τον σύνδεσμο της επίσημης ανακοίνωσης."],
    ["Ο έλεγχος του NOXA","Η ομάδα μας ελέγχει τον διοργανωτή και διασταυρώνει τις λεπτομέρειες με την πηγή. Η υποβολή περνά από έλεγχο πριν εμφανιστεί στην ενότητα συναντήσεων."],
    ["Μετά τη δημοσίευση","Μοιράσου τον σύνδεσμο με την παρέα σου. Οι επισκέπτες μπορούν να αποθηκεύσουν τη συνάντηση, να δουν το σημείο και να τη βάλουν στο ημερολόγιό τους."],
  ],
  en:[
    ["Before you submit","If you represent a club or business, have the event name, date, time and meeting point in Greece ready. Include a link to the official announcement for this specific event."],
    ["How review works","The NOXA team checks the organizer and compares the details with the official source. Only approved listings appear in the calendar."],
    ["Once it’s live","Share the listing with your community. Drivers and riders can save the event, find the meeting point and add it to their calendars."],
  ]
};

export function OrganizersMarketingPage({locale}:{locale:Locale}){
  const el=locale==="el",t=copy[locale],urls=siteLinks(locale);
  return <div className="nx nx-host">
    <Chrome locale={locale} path="/organizers"/>
    <main>
      <section className="nx-cover">
        <Image src="/scenes/gather.webp" alt="" fill priority unoptimized/>
        <div className="nx-caption">
          <p className="kicker">{el?"Για διοργανωτές":"FOR ORGANIZERS"}</p>
          <h1>{el?"Μάζεψε την":"Bring everyone"}<br/>{el?"παρέα.":"together."}</h1>
          <p>{el?"Διοργανώνεις συνάντηση αυτοκινήτων ή μοτοσικλετών στην Ελλάδα; Βοήθησε τον κόσμο να τη βρει στο NOXA.":"Hosting a car or motorcycle meet in Greece? Give drivers and riders one place to find the details."}</p>
          <div className="meet-acts">
            <a className="cta" href={urls.submit}>{t.add}<ArrowUpRight weight="bold"/></a>
            <a className="link" href="#guide">{t.how}<ArrowDown/></a>
          </div>
        </div>
      </section>
      <section id="guide" className="nx-guide">
        <div className="nx-words"><p className="kicker">NOXA Meets</p><h2>{el?"Πώς λειτουργεί;":"How it works"}</h2>
          <a className="link" href={urls.meets}>{t.find} <ArrowUpRight/></a>
        </div>
        <div className="nx-points">
          {steps[locale].map(([heading,body],i)=><article key={heading}><span>0{i+1}</span><div><h3>{heading}</h3><p>{body}</p></div></article>)}
          <a className="cta" href={urls.submit}>{t.add}<ArrowUpRight weight="bold"/></a>
        </div>
      </section>
    </main><Footer locale={locale}/>
  </div>
}
