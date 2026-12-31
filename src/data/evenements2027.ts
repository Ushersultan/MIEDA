// Programme signé de la MIEDA. Dates civiles, sans conversion de fuseau horaire.
// Les activités marquées *** sont communes à toutes les églises.
export interface Activite {
  id: number;
  fr: string;
  en: string;
  debut: string;
  fin: string;
  commune: boolean;
}

function activite(id: number, debut: string, fin: string | null, commune: boolean, fr: string, en: string): Activite {
  return { id, fr, en, debut: "2027-" + debut, fin: "2027-" + (fin ?? debut), commune };
}

export const programme = [
  activite(1, "01-10", null, true, "Premier culte d’action de grâce de 2027, jeûne et prière autour du thème de l’année", "First thanksgiving service of 2027, fasting and prayer for the year’s theme"),
  activite(2, "02-06", null, false, "Rencontre du Conseil supérieur", "High Council meeting"),
  activite(3, "02-07", null, true, "Offrandes des églises pour soutenir les districts et les régions", "Church offerings in support of districts and regions"),
  activite(4, "02-09", "02-11", false, "Rallye spirituel", "Spiritual rally"),
  activite(5, "02-12", null, true, "Pastorale nationale et internationale", "National and international pastors’ gathering"),
  activite(6, "02-13", null, true, "Présentation des vœux des pasteurs de la MIEDA au Rév. Dr Prophète DJEHA Kouadio", "New Year’s greetings from MIEDA pastors to Rev. Dr. Prophet DJEHA Kouadio"),
  activite(7, "02-21", null, false, "Jeûne et prière des élèves et étudiants", "Fasting and prayer for school and university students"),
  activite(8, "03-07", null, true, "Offrandes de soutien à la communication", "Offerings for communications"),
  activite(9, "04-04", null, true, "Offrandes de soutien à l’inspectorat de la MIEDA", "Offerings for the MIEDA inspectorate"),
  activite(10, "04-04", null, true, "Célébration de la Pâque", "Easter celebration"),
  activite(11, "04-14", "04-18", true, "Semaine de vie et de miracles", "Week of life and miracles"),
  activite(12, "05-02", null, true, "Offrandes de soutien à l’organisation des 30 ans de la MIEDA", "Offerings for MIEDA’s 30th anniversary celebrations"),
  activite(13, "05-09", null, false, "Jeûne et prière pour les personnes en quête d’emploi, les porteurs de projets et les candidats aux concours et examens", "Fasting and prayer for job seekers, people starting projects and those sitting exams"),
  activite(14, "06-02", "06-06", true, "Semaine de grâce", "Week of grace"),
  activite(15, "06-06", null, true, "Offrandes de soutien au département pastoral", "Offerings for the pastoral department"),
  activite(16, "06-30", "07-04", true, "Cri de détresse du juste et du malheureux", "The cry of the righteous and the afflicted"),
  activite(17, "07-04", null, true, "Offrandes de soutien au département des affaires sociales", "Offerings for the social affairs department"),
  activite(18, "07-16", "07-18", true, "Rencontre des pasteurs régionaux", "Regional pastors’ meeting"),
  activite(19, "08-08", null, true, "Offrandes de soutien à l’administration", "Offerings for administration"),
  activite(20, "08-09", "08-11", true, "Journée de consommation amère", "Day of eating bitter foods"),
  activite(21, "08-27", null, false, "Mini-veillée pour le mariage et l’enfantement", "Short prayer vigil for marriage and childbearing"),
  activite(22, "09-05", null, true, "Offrandes de soutien à l’organisation des 30 ans de la MIEDA", "Offerings for MIEDA’s 30th anniversary celebrations"),
  activite(23, "09-26", null, true, "Journée des cantiques nouveaux", "Day of new hymns"),
  activite(24, "10-03", null, true, "Offrandes de soutien à l’évangélisation et à l’implantation", "Offerings for evangelism and church planting"),
  activite(25, "10-10", null, false, "Jeûne et prière des élèves et étudiants", "Fasting and prayer for school and university students"),
  activite(26, "11-02", null, true, "Soirée de témoignages à la gloire de l’Éternel Dieu", "Evening of testimonies to the glory of the Lord God"),
  activite(27, "11-05", "11-07", true, "Journées de célébration des 30 ans de la MIEDA", "MIEDA’s 30th anniversary celebrations"),
  activite(28, "12-05", null, true, "Deuxième culte d’action de grâce de 2027", "Second thanksgiving service of 2027"),
  activite(29, "12-06", "12-08", true, "Jeûne d’humiliation", "Fast of humility before God"),
  activite(30, "12-10", null, true, "Nuit prophétique", "Prophetic night"),
  activite(31, "12-24", null, false, "Fête des enfants", "Children’s celebration"),
  activite(32, "12-31", null, false, "Mini-veillée de fin d’année", "Short New Year’s Eve vigil"),
];

export function forMonth(month: string, commonOnly: boolean) {
  return programme.filter(e => (!commonOnly || e.commune) &&
    (!month || (e.debut.slice(0, 7) <= month && month <= e.fin.slice(0, 7))));
}
