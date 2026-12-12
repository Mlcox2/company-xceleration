
export interface TeamMember {
    name: string;
    role: string;
    image: string;
    bio?: string;
    shortBio?: string;
    linkedin?: string;
}

export const LEAD_SYSTEM_SPECIALISTS = [
    "Matthew Cox, MPA, HonD",
    "Dan Cox",
    "Kim Riggs",
    "Dr. Michael Hatch",
    "Tara Elwess",
    "Francisco Servin",
    "Dr. Stefanie Hui",
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
    {
        name: "Matthew Cox, MPA, HonD",
        role: "CEO | Lead System Specialist",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/nSmi03CFhTx89dc3EbIf/media/c63f36e6-caf7-499e-9e52-e9e723285f90.png",
        bio: "Matt Cox is a System Specialist and lead coach with Company Xceleration Worldwide. He helps founders and leadership teams implement and sustain the operating system they run their company on, whether that's Bloom Growth OS, EOS, Scaling Up, or a system built in-house. His focus is the same either way: clear operating rhythms, decision structures, and accountability systems that hold up once they leave the leadership meeting.\n\nMatt holds a Bachelor’s degree in Mass Communications and a Master’s degree in Management and Public Administration. In 2009, he received the Good Ethics Award from the California State Senate. His background includes nonprofit leadership, where he founded and scaled programs serving children with special needs, with a focus on governance, ethics, and sustainable operations.\n\nBased in Las Vegas, Matt works with organizations facing growth strain, leadership bottlenecks, and execution gaps. He specializes in translating vision into weekly structure through structured meetings, quarterly planning, scorecards, and clear role ownership. His approach emphasizes repeatable systems, behavioral leadership, and disciplined follow-through.\n\nMatt also brings deep experience in public speaking, media, and executive facilitation. He designs and delivers system-focused presentations for leadership teams, boards, and operators who need alignment and traction. His role stays practical and direct: helping organizations move from choosing an operating system to actually living it.",
        linkedin: "https://www.linkedin.com/in/matthewlelandcox"
    },
    {
        name: "Dan Cox",
        role: "System Specialist",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/nSmi03CFhTx89dc3EbIf/media/23cd3d08-581d-4639-a9e5-28b405ad7488.png",
        bio: "Daniel Cox is a seasoned coach of the Company Xceleration Worldwide with over a decade of experience in human services and business. He excels in driving operational success and fostering growth within organizations. With a history of leading and owning multiple companies, Daniel creates and implements effective programs that enhance operational efficiency. His keen business acumen, honed through hands-on experience, helps make informed decisions for long-term success. Daniel is dedicated to staff development, offering expertise in training programs and certification as a facilitator in communication and cognitive/behavioral programs. His commitment to innovation and systematic program development ensures measurable results. Trust in Daniel's guidance for remarkable results.",
        linkedin: "https://www.linkedin.com/in/dl-cox"
    },
    {
        name: "Kim Riggs",
        role: "Health Program Specialist",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/nSmi03CFhTx89dc3EbIf/media/670f4b4c2e9d94db5fcfeac1.webp",
        bio: "Kim Riggs is a seasoned expert in public and behavioral health, with over two decades dedicated to improving community well-being and supporting vulnerable populations. She has held leadership roles across Nevada, including managing the Nevada Recovery Friendly Workplace Initiative and overseeing state and federal funding programs for opioid response. Kim's commitment to service extends to her work with Medicaid services and child welfare, where she has developed policies and programs that make a real difference. Her career is marked by a deep dedication to enhancing service delivery and advocating for effective policies that support the underserved.",
        linkedin: "https://www.linkedin.com/in/kim-riggs-935baa3a4"
    },
    {
        name: "Dr. Michael Hatch",
        role: "Government Relations Specialist",
        image: "/assets/images/michael-hatch.jpg",
        bio: "Dr. Michael Hatch is a Las Vegas pastor, community convener and certified John Maxwell leadership trainer. He is Senior Pastor of Balm of Gilead Global Ministries and founder of City Wide Unity Prayer, which brings 137 local churches together in prayer. A founding member of the City of Las Vegas Mayor's Faith Initiative since 2012, he chairs its Strengthening the Family work group and founded The FatherHood Project Las Vegas. At Company Xceleration, he connects industries with the right elected officials and decision makers. He is also a board certified pastoral counselor."
    },
    {
        name: "Tara Elwess",
        role: "Fractional COO Specialist",
        image: "/assets/images/tara-elwess.jpg",
        bio: "Tara Elwess is a Fractional COO who keeps the operations side of a business running cleanly. With over 10 years of experience, including her work as a Controller, she specializes in financial reporting, GAAP compliance, cash flow management and process improvement. She has streamlined accounting processes, reduced costs, built better billing and payroll systems, and led multi-state compliance efforts across diverse industries. Tara holds a Lean Six Sigma Green Belt and is passionate about building efficient systems that support long-term business success."
    },
    {
        name: "Francisco Servin",
        role: "Chief AI Officer Specialist",
        image: "/assets/images/francisco-servin.jpg",
        bio: "Francisco Servin is the founder of Wulfmind Elite Business Systems and leads the systems side of Company Xceleration's work. He designs agentic automations that triage inquiries, run multi-step follow-up, and move data between a practice's phone, CRM, scheduling and billing systems, with a human approval step before anything goes out under a client's name. The goal is simple: the routine work gets done on time, every time, and the team stays focused on the people in front of them.\n\nFrancisco's path to this work started in medicine. He set out to become a physician, earned his degree in cellular biology from UNLV, and became a lead research technician at UNLV's Nevada Institute of Personalized Medicine. There he worked in Linux and Python on whole-genome sequencing analysis, and he co-authored a peer-reviewed paper in Scientific Reports in 2019.\n\nBusiness was always part of his life too. He grew up inside his family's tax and accounting firm, Servicios Servin, giving him more than 20 years of first-hand experience with how small businesses actually run: the paperwork, the follow-up, and the owner who ends up in every decision. He eventually chose business over medical school, and he is now completing MIT's Applied Agentic AI for Organizational Transformation program.\n\nToday he builds automations for restaurants, professional firms and, above all, medical practices, where his scientific training and first-hand understanding of how clinics operate let him speak the language of both the front desk and the physician."
    },
    {
        name: "Deepa Hasija MD",
        role: "Child, Adolescent & Adult Psychiatrist",
        image: "/assets/images/deepa-hasija.jpg",
        bio: "Dr. Deepa Hasija has been treating and diagnosing children in the Las Vegas and Reno community for over 5 years. Dr Hasija is focused on treating children with depression, anxiety, ADHD, trauma, mood disorder, addiction. She also extends care to family members who are in need. She is a preferred psychiatrist for the foster care community.\n\nShe is the founder and owner of Satori Behavioral Health, is the Child and adolescent director of inpatient psychiatry, partial hospitalization program in a behavioral hospital, published author in Psychiatric Annals and published poet.\n\nShe received a certificate of commendation from Senator Harry Reid on her completion of the child and adolescent program from the University of Nevada."
    },
    {
        name: "Mihaela Holmes, LCSW",
        role: "Licensed Clinical Social Worker",
        image: "/assets/images/mihaela-holmes.jpg",
        bio: "Mihaela is a Licensed Clinical Social Worker, currently working for the School District as a School Social Worker, and Revival Therapy as a psychotherapist. She graduated with a Bachelor’s Degree in Psychology, and a Master’s in social work from University of Nevada, Las Vegas. She completed her Clinical Internship working as a School Social Worker, and as a psychotherapist, working in a Residential Inpatient facility, treating children and adolescents with severe emotional disturbance, trauma, psychotic and mood disorders.\n\nOriginally from Romania, coming to the United States on her own, as a live-in nanny/ Au Pair, over 25 years ago.\n\nHer background of over 25 years has been working with families, and clients of all ages, in all settings (IE: residential, foster care system, inpatient, outpatient, school system, community), as a Behavioral/ Mental Health practitioner, helping clients with various struggles, from ADHD/ ADD symptoms, to anxiety, depression, bi-polar disorders, PTSD, OCD, ODD, Schizophrenia, and other dysregulated nervous systems.\n\nHer approach in therapy is trauma-informed, and she believes in creating a nonjudgmental & safe environment, before teaching her clients how to learn to feel safe in their own bodies and then learning effective ways to feel safe in their environments. “Healing without safety is impossible.”\n\nMihaela is a Trauma-Sensitive Yoga Instructor, Mindfulness Facilitator, and completed her certification for teaching Social-Emotional Learning (SEL) skills to children, adolescents, and adults. She enjoys engaging students/ clients in play therapy, nature explorations, practical life skills, and movement. She tailors her therapy approaches to various personalities and temperament styles, including activities that help with behavior modification, teaching clients psycho-educational skills, CBT/ DBT skills, as well as helping clients process trauma by using Parts & Memories, Sound-Therapy and the Adult Chair Model, along with other hands-on skills that are practical to use in their daily lives.\n\nIn her free time, she enjoys spending time in nature, hiking, and around any body of water, kayaking, and paddle-boarding.\n\nHer therapy is staying grounded and connected at a spiritual level through music, art, yoga & meditation, enjoying playing instruments, singing, and journaling. Connecting with her clients and her friends through her hobbies, and heart-to-heart conversations are some of her favorite things to do."
    },
    {
        name: "Tammi Cox",
        role: "Human Resources & Talent Acquisition Professional",
        image: "/assets/images/tammi-cox.jpg",
        bio: "Tammi Cox is an experienced Human Resources and Talent Acquisition professional with over five years of hands-on experience supporting growing organizations. She is also the co-owner of a staffing agency based in Las Vegas, where she helps businesses secure reliable talent and build strong teams.\n\nShe focuses on recruiting, onboarding, employee relations, and aligning staffing strategies with company goals. Tammi has helped companies improve hiring processes, reduce turnover, and place the right people in the right roles.\n\nShe works closely with leadership to identify staffing needs, streamline operations, and create clear expectations across teams. Her approach is practical and people-focused, with a strong emphasis on accountability, clear communication, and consistent follow-through."
    },
    {
        name: "Kyle Dunlap",
        role: "Fractional CEO | Specialist, Psychiatric Hospitals",
        image: "/assets/images/fractional-ceo.jpg",
        bio: "Kyle Dunlap is a behavioral healthcare executive with a strong track record of leading operational transformation, clinical quality improvement, and sustainable growth within acute psychiatric hospital settings. He currently serves as Chief Executive Officer of Oceans Behavioral Hospital of the Permian Basin in Midland, Texas, where he has led a comprehensive turnaround of the facility’s operations, workforce stability, and community reputation.\n\nMr. Dunlap began his career in behavioral health in Las Vegas, Nevada, where he developed a foundational understanding of psychiatric care delivery in a complex and high-demand market. His early experience includes executive roles with Desert Parkway Behavioral Healthcare Hospital, youth residential treatment facilities, and Desert Winds Hospital, where he gained exposure to acute inpatient operations, regulatory environments, and the nuances of serving diverse patient populations. These formative years shaped his leadership approach and provided a strong operational lens that he has carried throughout his career across residential, inpatient, and multi-site behavioral health settings.\n\nIn his current role as CEO, Mr. Dunlap has focused on strengthening leadership alignment, enhancing workforce engagement, and expanding access to care through the development and integration of partial hospitalization (PHP) and intensive outpatient (IOP) programs. Known for his servant leadership philosophy, he emphasizes accountability, collaboration, and culture-driven performance. This approach has resulted in measurable improvements surrounding patient outcomes, staff retention, and operational efficiency.\n\nBeyond his professional work, Mr. Dunlap is an avid fitness enthusiast who enjoys hiking and mountain biking, as well as woodworking and hands-on mechanical work, including restoring and maintaining vehicles. He and his wife share a passion for international travel and cultural exploration, experiences that continue to shape his perspective and commitment to building inclusive, patient-centered systems of care. With both professional roots and personal ties to Las Vegas, Mr. Dunlap is energized by the opportunity to return to the market not only as an experienced operator, but as a builder, working to develop and scale a high-performing behavioral health platform positioned to meet growing demand in one of the nation’s fastest-growing behavioral health markets."
    },
    {
        name: "Dr. Stefanie Hui",
        role: "Lead Executive Coach | Event Specialist",
        image: "/assets/images/snh-consultant.jpg",
        bio: "Dr. Stefanie Hui, PhD, is the founder and coordinating consultant of SNH Consulting and a Licensed Alcohol and Drug Counselor. Her background spans behavioral health, addiction treatment and specialty court programs, with deep work in leadership development, organizational training, employee wellness and community initiatives. A 40 Under 40 honoree, she helps people see their own patterns, strengths and stress responses so they can move from overwhelm to clarity, and from ideas to action."
    },
    {
        name: "Bill Teel, MS, PSDS",
        role: "Executive Coaching Specialist | Adaptability System",
        image: "/assets/images/bill-teel.jpg",
        bio: "At Company Xceleration, Bill is the executive coaching specialist who brings the Adaptability System to client leaders.\n\nBill Teel retired from the Las Vegas Metropolitan Police Department in 2022 as a Captain after more than 24 years in jail operations, training, inmate programs, reentry, and oversight of medical and behavioral health services.\n\nHe holds a business management degree and a Master's in leadership from Grand Canyon University. Today he runs GROWLER Consulting, which works with the National Commission on Correctional Health Care and jail-industry businesses to promote best practices in correctional institutions."
    }
];
