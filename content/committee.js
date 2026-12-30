// Ethics Committee Organization. Ranks run highest to lowest. Each string in text is one paragraph.
const COMMITTEE = [
  {title:"I. Rank Structure", items:[
    {name:"Overseer", text:["A member of the O5 Council who oversees the entirety of the Ethics Committee. The Overseer reports on the Committee during Council Meetings and acts as the Ethics Committee's representative to all O5 Members, Meetings, and Inquiries."]},
    {name:"Chairman", text:["The head of the Board of Ethics.","A majority vote is required to appoint a Chairman, with the appointment also requiring the Overseer's approval. The Overseer retains the authority to veto the appointment.","To replace an existing Chairman, a valid reason must first be proposed to the Overseer. Only after this has been presented may a vote commence, with a majority vote required for the replacement to pass."]},
    {name:"Vice Chairman", text:["The second-in-command of the Board of Ethics.","The Vice Chairman is sponsored by the Chairman and must be approved through a majority vote of the Board."]},
    {name:"Board of Ethics", text:["The Board of Ethics makes the strategic decisions of the Ethics Committee and operates through a democratic process. Matters requiring approval are brought before the Board for a vote, with the Chairman responsible for formally passing approved decisions into effect.","The Board also holds the authority to revise the Code of Regulations & Ethics (CoRE)."]},
    {name:"Supervisory Member", text:["Supervisory Members are responsible for overseeing individual Subcommittees. They will generally have a Senior Committee Member serving as their second-in-command."]},
    {name:"Senior Committee Member", text:["Senior Committee Members are experienced members who have served with the Committee for a considerable period and demonstrated a high level of competence.","Members may be appointed to this position in recognition of their experience and capabilities."]},
    {name:"Committee Member", text:["Regular members of the Ethics Committee who are assigned to one of its Subcommittees and begin carrying out their duties."]},
    {name:"Probationary Member", text:["Official members of the Ethics Committee who are placed under the supervision of a Committee Member or higher for a period of one week.","Following this period, they undergo a review by a board of their peers to determine whether they are ready to advance to Committee Member."]},
    {name:"Intern", text:["Individuals who have successfully passed the Ethics Committee application process.","Interns primarily assist and learn from existing Committee members until they pass an Ethics Examination, upon which they advance to Probationary Member."]}
  ]},
  {title:"II. Subcommittees", items:[
    {name:"Office of Compliance", text:["Functions similarly to a Military Office of the Inspector General, focusing on organizational compliance, oversight, and ensuring that established regulations and standards are being upheld."]},
    {name:"Office of Investigations", text:["The internal investigative branch of the Ethics Committee. Functions similarly to an Internal Affairs division, conducting investigations and carrying out detective work into matters within the Committee's jurisdiction."]},
    {name:"Office of Recordskeeping", text:["Responsible for maintaining the Ethics Committee's official records and documentation.","This includes logging investigations, revisions to the Code of Regulations & Ethics, judicial decisions, and other official documents."]},
    {name:"Office of Public Affairs", text:["Responsible for the Ethics Committee's public relations and communications.","Acts as a liaison between the Committee and other Foundation departments, maintains the Committee's reputation throughout the Foundation, and publishes official statements and announcements."]},
    {name:"Tribunal Courts", text:["The judicial branch of the Ethics Committee, responsible for conducting judicial proceedings and handling matters brought before the Committee's Tribunal."]},
    {name:"Omega-1 \"Law's Left Hand\"", text:["The combative arm of the Ethics Committee.","Omega-1 assists in ensuring the Committee's protection and is responsible for helping enforce the Code of Regulations & Ethics in-game, including ensuring that the Ethics Committee itself upholds the Code."]}
  ]}
];
