import React, { useState, useEffect, useRef } from "react";
import "./Events.css";

const galleryImages = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

const imageMap = {};
for (const path in galleryImages) {
  const fileName = path.split("/").pop();
  imageMap[fileName] = galleryImages[path];
}
// added

const eventsData = [
  {
    id: "she",
    title: "She – The Hope",
    description: `Held as a meaningful prelude to the Installation Ceremony, "She the Hope" was a powerful celebration of strength, resilience, and inspiration. This event brought together passionate voices from within our own college, including student board members, who shared thought-provoking insights on gender equality, personal growth, and emotional well-being. This event aimed to light the thoughts of men on Women’s safety. They were motivated to write their thoughts in sticky notes and the girl members of the club elected the best one.`,
    images: ["she1.png", "she2.png"],
  },
  {
    id: "installation",
    title: "Installation Ceremony",
    description: `The Formal Installation Ceremony of the Leo Club of CEG marked the official induction of the newly elected office bearers for the upcoming term. Graced by our esteemed Chief Guest Lion S Bose, the event celebrated leadership, commitment, and service. The chief guest’s inspiring words urged the team to lead with empathy and work for meaningful change. The new board was installed by Lion Arif Nawas and pledged to uphold the values of the club, promote teamwork, and initiate community-focused projects. The ceremony reflected a shared vision to serve with passion, encouraging all members to strive for impact and uphold the spirit of LEO.`,
    images: ["install1.png", "install2.png", "install3.png"],
  },
  {
    id: "upsc",
    title: "Inauguration of UPSC Classes",
    description: `The Leo Club of CEG proudly inaugurated its UPSC preparatory classes, aiming to support students aspiring to serve the nation through civil services. Graced by our esteemed Chief Guest, Mohammed Yasar Arafath IRS, the event offered valuable insights into the UPSC journey, emphasizing the importance of dedication and strategic preparation. With guidance from experienced mentors and motivational words from aspirants and achievers, the program promises regular sessions, resources, and a strong peer community. This initiative reflects the club’s commitment to empowering students and fostering a culture of purposeful learning and national service.`,
    images: ["upscin1.png", "upscin2.png", "upscin3.png", "upscin4.png"],
  },
  {
    id: "thulir",
    title: "Thulir’25",
    description: `“Thulir’25” was an outreach initiative organized by the Leo Club of CEG, aimed at inspiring and uplifting the children of Surya Nagar. Our team engaged the kids in a variety of games and activities that promoted creativity, teamwork, and joy. From storytelling sessions to art and craft, every moment was filled with laughter and learning. As a gesture of support, we provided essential school supplies and educational materials to the children. The event was not just about giving, but about sharing — time, stories, smiles, and hope. It was a powerful reminder that even small efforts can nurture big dreams.`,
    images: [
      "thulir1.png",
      "thulir2.png",
      "thulir3.png",
      "thulir4.png",
      "thulir5.png",
    ],
  },
  {
    id: "recharge",
    title: "LEO Recharge",
    description: `The “LEO Recharge” program was designed as an academic support initiative to help juniors excel in their coursework. Organized by the Leo Club of CEG, senior members voluntarily conducted subject-wise mentorship sessions covering topics like Mathematics I & II, Programming, and core engineering subjects. The interactive and informal sessions encouraged open dialogue, conceptual clarity, and mutual learning. Juniors expressed gratitude for the clarity and tips provided by their seniors, making the sessions effective and impactful. This event fostered not only academic excellence but also camaraderie, mentorship, and the spirit of collective growth within the club.`,
    images: ["recharge1.png"],
  },
  {
    id: "joy",
    title: "Joy Across the Sea",
    description: `“Joy Across the Sea” was a cultural exchange event hosted virtually in collaboration with the Leo Club of Batticaloa from Sri Lanka. The session included interactive games, music, poetry, and informal chats where members from both clubs shared their cultural experiences, traditions, and club activities. Despite the geographical distance, the bond created during this event was genuine and heartwarming. The event highlighted the shared values of leadership, empathy, and service that transcend borders. It reinforced the spirit of global friendship and inspired us to stay connected and collaborate in future initiatives.`,
    images: ["joy1.jpg", "joy3.png"],
  },
  {
    id: "gd",
    title: "Group Discussions",
    description: `As part of our continuous efforts to support UPSC aspirants within our college, the Leo Club of CEG organized weekly Group Discussion (GD) sessions focused on current affairs and critical issues. These sessions helped participants improve their articulation, critical thinking, and confidence. Each session involved pre-selected topics, followed by structured discussions moderated by peers or seniors. Constructive feedback and collaborative insights made the discussions enriching for everyone involved. It also helped build a sense of community among aspirants, motivating them to stay informed and committed to their goals.`,
    images: ["gd1.png", "gd2.png", "gd3.jpg", "gd4.jpg"],
  },
  {
    id: "utsav",
    title: "LEO Utsav’25",
    description: `LEO Utsav’25 was a grand fundraising event organized by the Leo Club of CEG to support community development efforts in Kayar Village. The event was filled with engaging stalls, fun games, and competitions that attracted participation from across the campus. Every activity was carefully curated to offer entertainment while contributing to a noble cause. Volunteers worked tirelessly to plan and execute the event, ensuring a vibrant and joyful atmosphere. The funds raised through the event were dedicated to supporting infrastructure, education, and essential needs in Kayar Village, reflecting the club’s commitment to meaningful service and social responsibility.`,
    images: [
      "utsav1.png",
      "utsav2.png",
      "utsav3.png",
      "utsav4.png",
      "utsav5.png",
      "utsav6.png",
      "utsav7.png",
      "utsav8.png",
      "utsav9.png",
      "utsav10.png",
      "utsav11.png",
      "utsav12.jpg",
    ],
  },
  {
    id: "valediction",
    title: "Utsav Valediction",
    description: `The event culminated in a valediction ceremony, where winners of various competitions were felicitated with gifts and certificates in recognition of their performance. The highlight of the ceremony was the donation of the collected funds to the beneficiaries of Kayar village, handed over by Mr. Prathap Murugan, IAS.  
Mr. Prathap Murugan, IAS, graced the occasion as the chief guest and inspired the audience by sharing valuable insights into the UPSC examination journey. His guidance session was well-received by students, offering motivation and direction to aspirants dreaming of civil service careers.  
Utsav stood as a testament to how student-driven initiatives can make a tangible impact on society. The Leo Club of CEG extends its gratitude to all the participants, volunteers, and supporters, and a special thanks to Mr. Prathap Murugan for his presence and encouragement.  
Together, we celebrated. Together, we contributed. Together, we created change.`,
    images: ["valedict1.jpeg", "valedict2.png", "valedict3.png"],
  },
  {
    id: "open-call",
    title: "Open Call for First Years",
    description: `The club organized an open call to welcome all passionate first years to join the realm of leading, experiencing, and cherishing opportunities to serve society and even building wholesome and fun-filled memories of an undeniably gratifying part of their life at college that the club strives for in the academic year 2024–2025.  
The first years were taken on a walkthrough of the club’s activities, signature events, and the myriads of domains it has to offer for them to work and hone their professional, as well as life skills.`,
    images: ["open1.png"],
  },
  {
    id: "cat",
    title: "CAT Guidance Session",
    description: `The Leo Club of CEG hosted an insightful CAT Preparation Guidance Session, featuring our accomplished alumnus Akhil Kumar. The session covered strategies for effective time management, approaches to tackle mock tests, and tips for acing personal interviews and group discussions during the MBA admissions process. Akhil also shared personal anecdotes and emphasized the importance of consistency and smart preparation in cracking the CAT exam. Students found the session highly beneficial, especially the Q&A segment that addressed individual concerns and clarified doubts about various B-schools and application procedures.`,
    images: ["cat1.jpeg", "cat2.png", "cat3.png"],
  },
  {
    id: "upsc-session",
    title: "UPSC Career Guidance Session",
    description: `In our continued efforts to support students pursuing civil service careers, we were honored to host Mr. Shakeel Akhtar, IPS, for an inspiring and informative UPSC guidance session.  
Mr. Akhtar shared his personal journey, preparation strategies, and insights into the role of perseverance and discipline in cracking the UPSC examination.  
His words were motivational and thought-provoking, encouraging students to remain focused and dedicated to their goals. The session ended with an engaging Q&A where attendees sought advice on reading materials, exam patterns, and maintaining motivation.  
The event was an incredible learning opportunity and a source of renewed inspiration for aspiring civil servants.`,
    images: ["upsc1.jpeg", "upsc2.jpeg", "upsc3.png", "upsc4.png"],
  },
  {
    id: "convergence",
    title: "Convergence’25 – Alumni Meet",
    description: `Convergence’25 marked an emotional and inspiring reunion of former Leo Club of CEG members. Alumni from various batches came together to relive memories, share professional experiences, and celebrate the journey of the club.  
The event featured a panel where alumni recounted stories of growth, the impact of the club on their careers, and encouraged the current members to continue their legacy of service. It was a powerful reminder of how the bonds built through the club go beyond college life.  
With music, memories, and motivation, Convergence’25 created a bridge between the past and present, strengthening the spirit of our LEO family.`,
    images: ["convergence1.png"],
  },
  {
    id: "vidiyal",
    title: "Vidiyal’25",
    description: `Vidiyal’25 was an event aimed at spreading joy and knowledge among the children of Surya Nagar. The day began with a museum visit, sparking curiosity and learning through interactive exhibits and stories.  
Later, the children were taken to a park where they engaged in fun games and enjoyed lunch with the volunteers. The event concluded with the distribution of school kits and snacks.  
Vidiyal'25 embodied the joy of giving and the impact of kindness. For the children, it was a day of discovery, laughter, and love — and for us, a moment to reflect on the power of service.`,
    images: ["vidiyal1.png", "vidiyal2.png", "vidiyal3.png"],
  },
];

const Events = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageList, setImageList] = useState([]);
  const [fadeKey, setFadeKey] = useState(0);
  const [activeId, setActiveId] = useState(eventsData[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sectionRefs = useRef({});

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const openModal = (images, index) => {
    setImageList(images);
    setSelectedImage(images[index]);
    setCurrentIndex(index);
    setFadeKey((prev) => prev + 1);
  };

  const closeModal = () => {
    setSelectedImage(null);
    setImageList([]);
    setCurrentIndex(0);
  };

  const showPrev = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setSelectedImage(imageList[newIndex]);
      setCurrentIndex(newIndex);
      setFadeKey((prev) => prev + 1);
    }
  };

  const showNext = () => {
    if (currentIndex < imageList.length - 1) {
      const newIndex = currentIndex + 1;
      setSelectedImage(imageList[newIndex]);
      setCurrentIndex(newIndex);
      setFadeKey((prev) => prev + 1);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const threshold = 50;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > threshold) showNext();
    else if (diff < -threshold) showPrev();
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!selectedImage) return;
      if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedImage, currentIndex, imageList]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -60% 0px" }
    );

    eventsData.forEach((event) => {
      const ref = sectionRefs.current[event.id];
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`events-page ${sidebarOpen ? "sidebar-open" : ""}`}>
      <button
        className="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ‹
      </button>

      <aside className="events-sidebar">
        <ul>
          {eventsData.map((event) => (
            <li key={event.id}>
              <a
                href={`#${event.id}`}
                className={activeId === event.id ? "active" : ""}
                onClick={() => setSidebarOpen(false)}
              >
                {event.title}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <div className="events-content">
        <h1 className="events-heading">Our Events</h1>
        {eventsData.map((event, i) => (
          <section
            key={event.id}
            id={event.id}
            ref={(el) => (sectionRefs.current[event.id] = el)}
            className="event-card"
          >
            <h2 className="event-title">{event.title}</h2>
            <div className="event-images">
              {event.images.map((imgName, j) => (
                <img
                  src={imageMap[imgName]}
                  alt=""
                  className="event-img"
                  key={j}
                  onClick={() => openModal(event.images, j)}
                />
              ))}
            </div>
            <div className="event-details">
              <p>{event.description}</p>
            </div>
          </section>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fullscreen-modal"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="modal-content">
            <img
              key={fadeKey}
              src={imageMap[selectedImage]}
              alt="Zoomed"
              className="fade-image"
            />
            <button className="close-btn" onClick={closeModal}>
              ×
            </button>
            {currentIndex > 0 && (
              <button className="modal-arrow left" onClick={showPrev}>
                ‹
              </button>
            )}
            {currentIndex < imageList.length - 1 && (
              <button className="modal-arrow right" onClick={showNext}>
                ›
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
