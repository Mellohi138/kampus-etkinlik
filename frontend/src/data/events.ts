import type { CampusEvent } from "../types/campus-event";

export const events: CampusEvent[] = [
    {
        _id: "event-1",
        owner: "",
        title: "Kariyer Günleri 2026",
        category: "Seminer",
        capacity: 100,
        date: "12-10-2026",
        time: "14:00",
        location: "A Blok Konferans Salonu",
        description: "Mezunlarla kariyer söyleşileri ve şirket stantları.",
        image: "/afis.svg"
    },
    {
        _id: "event-2",
        "owner": "",
        title: "Robotik Atölyesi",
        category: "Atölye",
        capacity: 20,
        date: "20-10-2026",
        time: "10:00",
        location: "Bilgisayar Laboratuvarı 2",
        description: "Arduino ile çizgi izleyen robot yapımı, başlangıç seviyesi."
    },
    {
        _id: "event-3",
        "owner": "",
        title: "Web Tasarım Atölyesi",
        category: "Atölye",
        capacity: 30,
        date: "3-11-2026",
        time: "15:00",
        location: "Bilgisayar Laboratuarı 1",
        description: "HTML ve CSS ile kişisel sayfanı yap"
    },
    {
        _id: "event-4",
        "owner": "",
        title: "Siber Güvenlik Söyleşisi",
        category: "Söyleşi",
        capacity: 50,
        date: "27-10-2026",
        time: "13:00",
        location: "B Blok Amfi 1",
        description: "Sektörden bir uzmanla güvenlik kariyeri üzerine sohbet."
    },
    {
        _id: "event-5",
        "owner": "",
        title: "Girişimcilik Zirvesi",
        category: "Seminer",
        capacity: 150,
        date: "05-11-2026",
        time: "11:00",
        location: "A Blok Konferans Salonu",
        description: "Genç girişimcilerle başarı hikayeleri ve fikir geliştirme."
    },
    {
        _id: "event-6",
        "owner": "",
        title: "Yapay Zeka Sohbetleri",
        category: "Söyleşi",
        capacity: 80,
        date: "10-11-2026",
        time: "16:00",
        location: "Mühendislik Konferans Salonu",
        description: "Yapay zekanın geleceği ve etik tartışmalar."
    }
];