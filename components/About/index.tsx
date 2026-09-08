"use client";

import { useState } from "react";
import Image from "next/image";

interface CommitteeMember {
  id: number;
  name: string;
  description: JSX.Element;
  image: string;
}

export default function About() {
  const committeeMembers: CommitteeMember[] = [
    {
      id: 1,
      name: "Prof. Dr. Giash Uddin Talukder",
      description: (
        <>
          <strong>Chairman</strong>
          <br />
          Dr. Giash is currently heading the Shariah supervisory committee of Bangladesh Finance Limited as the Chairman. He studied Diploma in Arabic & Islamic Culture at King Saud University, Riyadh, KSA, and did PhD in The Miracle of the holy Quran- University of Chittagong. At the age of 51, he brings expertise in Islamic Financing to the board of Bangladesh Finance Islamic Wing Shariah Supervisory Committee. Apart from this role, he is also leading Central Shari’ah Board for Islamic Banks of Bangladesh (CSBIB) as Chairman. He is also playing a role as a member of the Shari'ah Advisory Committee of Bangladesh Bank. Along with these roles, he is also working as Chairman in some other prominent banks in Bangladesh and teaching at the University of Chittagong as a Professor of the Department of Arabic.
        </>
      ),
      image: "/images/shariah_committee/Prof.-Dr.-Giash-Uddin-Talukder-scaled.jpeg",
    },
    {
      id: 2,
      name: "Md. Abdul Awwal Sarker",
      description: (
        <>
          <strong>Member</strong>
          <br />
          <div className="text-justify">
            Mr. Abdul Awwal is currently playing role at Bangladesh Finance Islamic wing as a member to the Shari’ah Supervisory Committee. In his academic life, he studied MS in International Finance at Loughborough University School of Business and Economics and completed M.A. in Economics from Rajshahi University. He has been working as a prominent researcher in Islamic Banking & Finance for quite a long period. Throughout his career he had served Bangladesh Bank as an Executive Director (Research); Al-Arafah Islami Bank Training and Research Institute as Director General; Institute of Islamic Banking and Insurance (London, UK), Bangladesh Regional Office as Director General. Apart from these he is also a part of Shari’ah Supervisory Committee of several leading banks. He is also contributing as a working committee member of Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI), Bahrain.
          </div>
        </>
      ),
      image: "/images/shariah_committee/Md.-Abdul-Awwal-Sarker-scaled.jpeg",
    },
    {
      id: 3,
      name: "Dr. Zubair Muhammad Ehsanul Haque, CSAA",
      description: (
        <>
          <strong>Member</strong>
          <br />
          Dr. Zubair is currently working as a member to the Shari’ah Supervisory Committee of Bangladesh Finance Islamic Wing. He is teaching at the University of Dhaka as a professor of department of Arabic. He has done his PhD from the University of Dhaka. He has served The Government Republic of Bangladesh as District Information Officer (20th BCS). Apart from this, he is also a part of Shari’ah Supervisory Committee of several leading banks. He is also contributing to Centre for Zakat Management (CZM) as a member of Shari’ah Supervisory Committee. He is a Certified Shari’ah Supervisor and Auditor from Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI), Bahrain
        </>
      ),
      image: "/images/shariah_committee/Dr.-Zubair-Muhammad-Ehsanul-Haque-CSAA-scaled.jpeg",
    },
    {
      id: 4,
      name: "Dr. Md. Ruhul Amin Rabbani",
      description: (
        <>
          <strong>Member</strong>
          <br />
          Dr. Ruhul is currently working as a member to the Shari’ah Supervisory Committee of Bangladesh Finance Islamic Wing. He studied Doctor of Philosophy, Department of Fiqh and Usul al Fiqh at International Islamic University Malaysia and completed Master of Theology & Islamic Studies from Islamic University, Kushtia. Currently he is working as an Assistant Professor of Islamic Studies at Asian University of Bangladesh. He is also contributing as a member to the Shari’ah Supervisory Committee of several banks. Apart from this, he is also holding the position of Assistant Director at Bangladesh Islamic Law Research and Legal Aid Centre.
        </>
      ),
      image: "/images/shariah_committee/Dr.-Md.-Ruhul-Amin-Rabbani-scaled.jpeg",
    },
    {
      id: 5,
      name: "Md. Kyser Hamid",
      description: (
        <>
          <strong>Member</strong>
          <br />
          <p>
            Md. Kyser Hamid is leading Bangladesh Finance as Managing Director and CEO with 17 years of experience working in Bangladesh's financial services industry. He is well-known for transforming BRAC Bank's retail business while serving as the bank's Head of Retail Sales and Regional Distribution. He was instrumental in building a robust customer base and a reliable business model at IDLC Finance & DBH. For both the organization he was the change agent. Under his able leadership Bangladesh Finance already achieved AA credit rating, ICAB Award, ICSB Award, SAFA Award, Most Sustainable Financial Institution Award & many other recognitions.
          </p>
          <br></br>
          <p>
            He played a key role in developing IPDC into a AAA-rated and greatest financial institution in the country while serving as Deputy Managing Director. He has a North South University MBA in Marketing and a University of Dhaka BBA majoring in Accounting and Information Systems. In India, Malaysia, and Singapore, he received a wide range of training. He also took part in a number of knowledge-sharing forums and business visits in South Asia, the Middle East, Asia Pacific, UK & USA.
          </p>
          <br></br>
          <p>
            Along with this glorious corporate career Mr. Kyser also contributed in many financial and social welfare entities. Currently he’s an Executive Committee Member of Bangladesh Association of Publicly Listed Companies (BAPLC) and key contributor for the interest of publicly listed companies, Standing Committee Member of FBCCI on NBFIs, key member of BLFCA (Bangladesh Leasing & Finance Companies Association), a veteran rotary member (PHF) and contributing significantly for the social well-being of the country. He also was a visiting professor and adjunct faculty member for ASA university & BGMEA university for 5 years.
          </p>
        </>
      ),
      image: "/images/shariah_committee/KYSER HAMID-scaled-1.jpeg",
    },
    {
      id: 6,
      name: "Munshi Md. Ashfaqul Alam",
      description: (
        <>
          <strong>Member</strong>
          <br />
        <p>
          Mr. Munshi Md. Ashfaqul Alam has more than 15 years of experience in Banking and Financial Institutions. Currently, he is working as a member of the Shariáh Supervisory Committee of Bangladesh Finance Islamic wing and Head of the Islamic Finance Division.
        </p>
        <br></br>
        <p>
          He has an outstanding record of professional excellence in several Banks and Financial Institutions both at home and abroad. His areas of expertise are in Islamic finance, Branch Banking, inward foreign remittance business, correspondent banking, channel development, sales force management, and investment risk management. Mr. Munshi’s previous employers include with others Social Islami Bank Ltd., Jamuna Bank Ltd., BRAC Bank Ltd., Asia Exchange Centre LLC.UAE, UAE Exchange Centre LLC. UAE, Atish Dipankar University of Science and Technology and University of Information Technology & Sciences.
        </p>
        <br></br>
        <p>
          He has obtained his MBA and BBA both from Department of Accounting & Information Systems- University of Dhaka. Mr. Munshi is a Certified Shariáh Advisor & Auditor (CSAA) from AAOIFI (Accounting & Auditing Organization for Islamic Financial Institutions, Bahrain. He is also a Certified Islamic Banking & Finance Professional (CIBFP) from BIBM (Bangladesh Institute of Bank Management).
        </p>
        

        </>
      ),
      image: "/images/shariah_committee/Mr.-Munshi-Md.-Ashfaqul-Alam-scaled.jpeg",
    },
  ];

  const [selectedMember, setSelectedMember] = useState<CommitteeMember | null>(null);

  const openModal = (member: CommitteeMember) => {
    setSelectedMember(member);
  };

  const closeModal = () => {
    setSelectedMember(null);
  };

  return (
    <div>
      <div className="bg-white dark:bg-gray-900">
        <section className="bg-primary-dark text-black dark:text-white py-8">
          <div className="container mx-auto text-center">
            {/* Add optional content here */}
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-4xl font-bold text-orange-600 dark:text-orange-300 mb-8">OVERVIEW</h2>
            <p className="text-justify text-lg text-black dark:text-white mb-16">
              Bangladesh Finance Islamic offers a comprehensive suite of Shariah-compliant financial products and services, meticulously designed to meet your financial needs ethically and responsibly. With a commitment to the principles of Islamic Shariah, we provide innovative and inclusive solutions through a growing network, ensuring accessibility and convenience for our valued clients across the country.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-orange-600 dark:text-orange-300">Islamic Banking</h3>
                <p className="text-justify text-black dark:text-white mt-4">
                  Islamic Banking is a financial system conducting banking and business activities in line with the provisions and principles of Islamic Shariah. It follows the beliefs and principles of Shariah jurisprudence pertaining to trade and business. The modern Islamic Banking industry emerged only in the 1970s, in large part because of efforts by early 20th-century Muslim economists who envisioned alternatives to conventional Western Economics, whose interest-based transactions violate Shariah.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-orange-600 dark:text-orange-300">Inception of BD Finance Islamic Banking</h3>
                <p className="text-justify text-black dark:text-white mt-4">
                  Bangladesh Finance Islamic was established to provide Shariah-compliant financial solutions, aligning with the nation's growing demand for ethical banking practices. By offering a comprehensive suite of products and services, Bangladesh Finance Islamic aims to meet the diverse financial needs of its clients while adhering strictly to Islamic principles. This dedication underscores the institution's role in promoting ethical finance and contributing to the sustainable economic development of Bangladesh.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto">
            <h2 className="text-center text-4xl font-bold text-orange-600 dark:text-orange-300 mb-8">Shariah Advisory Committee</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {committeeMembers.map((member) => (
                <div
                  key={member.id}
                  className="relative bg-gray-300 h-48 dark:bg-gray-700 rounded-lg overflow-hidden cursor-pointer"
                  onClick={() => openModal(member)}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    layout="fill"
                    objectFit="contain"
                    className="transition-transform duration-300 transform hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <p className="text-white text-lg font-semibold">{member.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Popup */}
          {selectedMember && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
              onClick={closeModal}
            >
              <div
                className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-lg w-full h-[80vh] overflow-y-auto relative"
                onClick={(e) => e.stopPropagation()}
>

                <button
                  className="absolute top-4 right-4 text-black dark:text-white"
                  onClick={closeModal}
                >
                  &times;
                </button>
                <h3 className="text-xl font-bold mb-4 text-black dark:text-white">{selectedMember.name}</h3>
                <div className="text-black dark:text-gray-300">{selectedMember.description}</div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
