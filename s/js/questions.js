// To add a question: QUESTIONS.push(Q(id,category,difficulty 1-3,hyText,enText,[4 hy answers],[4 en answers]|null,correctIndex))
const QUESTIONS=[];
function Q(id,c,d,qh,qe,ah,ae,k){const x={id,c,d,q:[qh,qe],a:[ah,ae||ah],k};QUESTIONS.push(x);return x}
Q(1,'geo',1,'Ո՞րն է Հայաստանի մայրաքաղաքը','What is the capital of Armenia?',['Երևան','Գյումրի','Վանաձոր','Դիլիջան'],['Yerevan','Gyumri','Vanadzor','Dilijan'],0);
Q(2,'geo',2,'Ո՞րն է աշխարհի ամենամեծ օվկիանոսը','Which is the largest ocean in the world?',['Խաղաղ','Ատլանտյան','Հնդկական','Հյուսիսային Սառուցյալ'],['Pacific','Atlantic','Indian','Arctic'],0);
Q(3,'math',1,'Որքա՞ն է 12 × 12-ը','What is 12 × 12?',['124','144','164','134'],null,1);
Q(4,'math',2,'Որքա՞ն է 169-ի քառակուսի արմատը','What is the square root of 169?',['11','12','13','14'],null,2);
Q(5,'ahist',1,'Ո՞վ է ստեղծել հայոց գրերը','Who created the Armenian alphabet?',['Մեսրոպ Մաշտոց','Մովսես Խորենացի','Սայաթ-Նովա','Կոմիտաս'],['Mesrop Mashtots','Movses Khorenatsi','Sayat-Nova','Komitas'],0);
Q(6,'ahist',2,'Ո՞ր թվականին Հայաստանը քրիստոնեությունը հռչակեց պետական կրոն','In which year did Armenia adopt Christianity as its state religion?',['301','451','405','1918'],null,0);
Q(7,'whist',1,'Ո՞ր ժողովուրդն է կառուցել Գիզայի բուրգերը','Which people built the pyramids of Giza?',['Հին եգիպտացիները','Հին հույները','Հռոմեացիները','Մայաները'],['Ancient Egyptians','Ancient Greeks','Romans','Maya'],0);
Q(8,'whist',2,'Ո՞ր թվականին ավարտվեց Երկրորդ համաշխարհային պատերազմը','In which year did World War II end?',['1939','1945','1950','1918'],null,1);
Q(9,'sci',1,'Ո՞րն է ջրի քիմիական բանաձևը','What is the chemical formula of water?',['H2O','CO2','O2','NaCl'],null,0);
Q(10,'sci',2,'Ո՞ր գազն են բույսերը կլանում ֆոտոսինթեզի ժամանակ','Which gas do plants absorb during photosynthesis?',['Ածխաթթու գազ','Թթվածին','Ազոտ','Ջրածին'],['Carbon dioxide','Oxygen','Nitrogen','Hydrogen'],0);
Q(11,'lit',1,'Ո՞վ է «Խենթը» վեպի հեղինակը','Who wrote the novel "Khent" (The Madman)?',['Րաֆֆի','Հովհաննես Թումանյան','Ավետիք Իսահակյան','Վահան Տերյան'],['Raffi','Hovhannes Tumanyan','Avetik Isahakyan','Vahan Teryan'],0);
Q(12,'lit',2,'Ո՞վ է գրել «Համլետ» ողբերգությունը','Who wrote the tragedy "Hamlet"?',['Շեքսպիր','Դանթե','Հյուգո','Գյոթե'],['Shakespeare','Dante','Hugo','Goethe'],0);
Q(13,'art',1,'Ո՞վ է նկարել «Մոնա Լիզան»','Who painted the "Mona Lisa"?',['Լեոնարդո դա Վինչի','Պաբլո Պիկասո','Վան Գոգ','Կլոդ Մոնե'],['Leonardo da Vinci','Pablo Picasso','Van Gogh','Claude Monet'],0);
Q(14,'art',2,'Ո՞վ է «Սուսերով պարի» հեղինակը','Who composed the "Sabre Dance"?',['Արամ Խաչատրյան','Կոմիտաս','Ալեքսանդր Սպենդիարյան','Չայկովսկի'],['Aram Khachaturian','Komitas','Alexander Spendiaryan','Tchaikovsky'],0);
Q(15,'logic',2,'Շարունակիր շարքը՝ 2, 4, 8, 16, ...','Continue the sequence: 2, 4, 8, 16, ...',['24','32','30','64'],null,1);
Q(16,'logic',3,'3 մեքենան 3 րոպեում պատրաստում է 3 իր։ Քանի՞ րոպեում 100 մեքենան կպատրաստի 100 իր','3 machines make 3 items in 3 minutes. How many minutes will 100 machines need to make 100 items?',['1','3','33','100'],null,1);
Q(17,'tech',1,'Ի՞նչ է CPU-ն համակարգչում','What is the CPU in a computer?',['Կենտրոնական պրոցեսոր','Վիդեո քարտ','Կոշտ սկավառակ','Հիշողության քարտ'],['Central processor','Graphics card','Hard drive','Memory card'],0);
Q(18,'tech',2,'Ովքե՞ր են հիմնադրել Microsoft-ը','Who founded Microsoft?',['Բիլ Գեյթս և Փոլ Ալեն','Սթիվ Ջոբս','Իլոն Մասկ','Մարկ Ցուկերբերգ'],['Bill Gates and Paul Allen','Steve Jobs','Elon Musk','Mark Zuckerberg'],0);
Q(19,'bio',1,'Քանի՞ ոտք ունի սարդը','How many legs does a spider have?',['6','8','10','4'],null,1);
Q(20,'bio',3,'Բջջի ո՞ր օրգանոիդն է կոչվում «էներգիայի կայան»','Which cell organelle is called the "powerhouse of the cell"?',['Միտոքոնդրիում','Կորիզ','Ռիբոսոմ','Վակուոլ'],['Mitochondrion','Nucleus','Ribosome','Vacuole'],0);
Q(21,'astro',1,'Ո՞րն է Երկրին ամենամոտ աստղը','Which star is closest to Earth?',['Արև','Սիրիուս','Պոլյարիս','Ալֆա Կենտավրոս'],['The Sun','Sirius','Polaris','Alpha Centauri'],0);
Q(22,'astro',2,'Ո՞ր գալակտիկայում է գտնվում Արեգակնային համակարգը','In which galaxy is the Solar System located?',['Ծիր Կաթին','Անդրոմեդա','Եռանկյուն','Մեծ Մագելանյան Ամպ'],['Milky Way','Andromeda','Triangulum','Large Magellanic Cloud'],0);
Q(23,'general',1,'Ո՞րն է Հայաստանի ազգային դրամը','What is the national currency of Armenia?',['Դրամ','Ռուբլի','Լարի','Եվրո'],['Dram','Ruble','Lari','Euro'],0);
Q(24,'general',3,'Ո՞րն է բնության մեջ ամենակարծր նյութը','What is the hardest natural substance?',['Ադամանդ','Երկաթ','Քվարց','Գրանիտ'],['Diamond','Iron','Quartz','Granite'],0);
