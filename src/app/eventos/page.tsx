import ArticlePreview from '../articulos/components/ArticlePreview'
import PageHero from './components/PageHero'
import styles from '@/app/articulos/articulos.module.css'
/* IMAGES */
import bestUFC2025 from '@/assets/eventos/articulos/0-10/mejores_eventos_ufc-2025.webp'
import queEsDWCS from '@/assets/eventos/articulos/0-10/dwcs_que_es.webp'
import whittakerVSderidder from '@/assets/eventos/fight-night/0-150/0-15/whittaker-deridder.webp'
import ufc318 from '@/assets/eventos/ufc/0-150/0-15/ufc318.webp'
import tairaVSpark from '@/assets/eventos/fight-night/0-150/0-15/taira_vs_park.webp'
import dolidzeVShernandez from '@/assets/eventos/fight-night/0-150/0-15/dolidze_hernandez.webp'
import walkerVSmingyang from '@/assets/eventos/fight-night/0-150/0-15/walker_vs_mingyang.webp'
import imavovBorralho from '@/assets/eventos/fight-night/0-150/0-15/imavov_vs_borralho.webp'
import ufc319 from '@/assets/eventos/ufc/0-150/0-15/ufc319.webp'
import lopesSilva from '@/assets/eventos/fight-night/0-150/0-15/lopes-vs-silva.webp'
import ulbergReyes from '@/assets/eventos/fight-night/0-150/0-15/ulberg-vs-reyes.webp'
import ufc320 from '@/assets/eventos/ufc/0-150/0-15/ufc320.webp'
import deridderAllen from '@/assets/eventos/fight-night/0-150/0-15/deridder-allen.webp'
import ufc321 from '@/assets/eventos/ufc/0-150/0-15/ufc321.webp'
import ufc322 from '@/assets/eventos/ufc/0-150/0-15/ufc322.webp'
import oliveiraGamrot from '@/assets/eventos/fight-night/0-150/0-15/oliveira-vs-gamrot.webp'
import kapeRoyval from '@/assets/eventos/fight-night/0-150/0-15/royval-kape.webp'
import ufc323 from '@/assets/eventos/ufc/0-150/0-15/ufc323.webp'
import ufc324 from '@/assets/eventos/ufc/0-150/0-15/ufc324.webp'
import ufc325 from '@/assets/eventos/ufc/0-150/0-15/ufc325.webp'
import stricklandVShernandez from '@/assets/eventos/fight-night/0-150/0-15/strickland_hernandez.webp'
import MorenoKavanagh from '@/assets/eventos/fight-night/0-150/0-15/moreno-vs-kavanagh.webp'
import emmetVSvallejos from '@/assets/eventos/fight-night/0-150/0-15/emmet_vallejos.webp'
import ufc326 from '@/assets/eventos/ufc/0-150/0-15/ufc326.webp'
import ufc328 from '@/assets/eventos/ufc/0-150/0-15/ufc328.webp'
import ufcWhiteHouse from '@/assets/eventos/ufc/0-150/0-15/ufc_casa_blanca.webp'
import ufcBaku from '@/assets/eventos/fight-night/0-150/0-15/fiziev-torres.webp'
import ufc329 from '@/assets/eventos/ufc/0-150/0-15/ufc329.webp'
import ufc330 from '@/assets/eventos/ufc/0-150/0-15/ufc330.webp'
import silvaDelgado from '@/assets/eventos/fight-night/0-150/0-15/ufc_noche.webp'
import ufc332 from '@/assets/eventos/ufc/0-150/0-15/ufc332.webp'
import allenDuncan from '@/assets/eventos/fight-night/0-150/16-30/allen-vs-duncan.webp'
import buckleyVSMallot from '@/assets/eventos/fight-night/0-150/16-30/buckley-vs-malott.webp'
import ufc333 from '@/assets/eventos/ufc/0-150/0-15/ufc333.webp'

export default function Eventos () {
    return (
        <main className={styles.articulos}>
            <PageHero />
            <section className={styles.articles__container}>
                <ArticlePreview img={queEsDWCS} url='/eventos/dana-white-contender-series-que-es' title='Que es el Dana White Contender Series' author={null} text='¿Qué es y Cómo Funciona el Dana White Contender Series? El programa de televisión donde los peleadores compiten por un contrato con la UFC' date='19/08/2025' />
                <ArticlePreview img={bestUFC2025} url='/eventos/mejores-eventos-ufc-2025' title='Los Mejores Eventos de UFC en 2025' author={null} text='La lista de los 3 mejores eventos de la UFC en el año 2025: Islam Makhachev, Alex Pereira, Merab Dvalishvili, Alexander Volkanovski.' date='17/12/2025' />
                <ArticlePreview img={ufc333} url='/eventos/ufc333' title='UFC 333: ¡Alexander Volkanovski Noquea a Movsar Evloev en el Segundo Asalto y Sigue Siendo Campeón de la UFC! ¡Petr Yan Derrota a Merab Dvalishvili en La Pelea de la Noche y Sigue Siendo Campeón!' author={null} text='¡Alexander Volkov Derrota a Rizvan Kuniev por Decisión Unánime! ¡Lone&apos;er Kavanagh Noquea a Ramazan Temirov en el Primer Asalto!' date='24/10/2026' />
                <ArticlePreview img={buckleyVSMallot} url='/eventos/ufc-fight-night-buckley-vs-malott' title='UFC Fight Night: ¡Mike Malott Noquea a Joaquin Buckley en el Segundo Asalto!' author={null} text='¡Jasmine Jasudavicius Derrota a Erin Blanchfield Por Decisión Unánime! ¡Cristian Perez Noquea a Kyle Nelson en el Primer Asalto!' date='17/10/2026' />
            </section>
            <h2 className={styles.articulos__title}>Últimos Eventos</h2>
            <section className={styles.articles__container}>
                <ArticlePreview img={allenDuncan} url='/eventos/ufc-fight-night-allen-vs-duncan' title='UFC Fight Night: ¡Brendan Allen Somete a Christian Leroy Duncan en el Quinto y Último Asalto!' author={null} text='¡Loopy Godinez Derrota a Ketlen Souza por Decisión Unánime! ¡Francisco Prado Noquea a Ismael Bonfim en el Primer Asalto!' date='10/10/2026' />
                <ArticlePreview img={ufc332} url='/eventos/ufc332' title='UFC 332: ¡Natalia Silva Derrota a Wang Cong y es la Nueva Campeona! ¡Payton Talbott Noquea a Deiveson Figueiredo en el Primer Asalto!' author={null} text='¡Esteban Ribovics Noquea a King Green en el Primer Asalto! ¡Roman Kopylov Noquea a Ateba Gautier en el Primer Asalto!' date='03/10/2026' />
                <ArticlePreview img={silvaDelgado} url='/eventos/fight-night-silva-delgado' title='UFC Noche: ¡Jean Silva Somete a Jose Miguel Delgado en el Tercer Asalto!' author={null} text='¡Brandon Moreno Derrota a Joseph Morales por Decisión Dividida! ¡Alexa Grasso Derrota a Maonon Fiorot por Decisión Unánime!' date='12/09/2026' />
                <ArticlePreview img={ufc330} url='/eventos/ufc330' title='UFC 330: ¡Islam Makhachev Derrota a Ian Garry Por Decisión Unánime y Sigue Siendo Campeón! ¡Mackenzie Dern Derrota a Gillian Robertson por Decisión Unánime y Retiene el Cinturón!' author={null} text='¡Esteban Ribovics Noquea en el Segundo Asalto en el Retiro de Edson Barboza! ¡Chidi Njokuani Derrota a Joel Álvarez por Decisión Unánime!' date='15/08/2026' />
                <ArticlePreview img={ufc329} url='/eventos/ufc329' title='UFC 329: ¡Conor McGregor Se Lesiona Nuevamente y Cae Derrota ante Holloway! ¡Paddy Pimblett Somete a Benoit Saint Denis en el Primer Asalto!' author={null} text='¡Mario Bautista Derrota a Cory Sandhagen por Decisión Unánime! ¡Brandon Royval Somete a Loneer Kavanagh en el Tercer Asalto!' date='11/07/2026' />
                <ArticlePreview img={ufcBaku} url='/eventos/fight-night-fiziev-torres' title='UFC Baku: ¡Rafael Fiziev Noquea a Manuel Torres en el Segundo Asalto!' author={null} text='¡Shara Magomedov Derrota a Michel Pereira por Decisión Unánime! ¡Kaan Ofli Somete a Javier Reyes en el Primer Asalto!' date='27/06/2026' />
                <ArticlePreview img={ufcWhiteHouse} url='/eventos/ufc-casa-blanca' title='UFC Casa Blanca: ¡La Esquina de Ilia Topuria Abandona el Combate y Justin Gaethje es Nuevo Campeón por TKO! ¡Ciryl Gane Noquea a Alex Pereira en el Segundo Asalto y es Campeón Interino Otra Vez!' author={null} text='¡Sean O&apos;Malley Noquea a Aiemann Zahabi en el Segundo Asalto! ¡Josh Hokit Noquea a Derrick Lewis en el Segundo Asalto!' date='14/06/2026' />
                <ArticlePreview img={ufc328} url='/eventos/ufc328' title='UFC 328: ¡Sean Strickland Sorprende al Mundo y Derrota a Khamzat Chimaev y es Nuevo Campeón! ¡Joshua Van Noquea a Tatsuro Taira en el Último Asalto en La Pelea de la Noche!' author={null} text='¡Alexander Volkov Derrota a Waldo Cortes Acosta por Decisión Unánime! ¡Yaroslav Amosov Somete a Joel Álvarez en el Segundo Asalto!' date='09/05/2026' />
                <ArticlePreview img={emmetVSvallejos} url='/eventos/fight-night-emmet-vallejos' title='UFC Fight Night: ¡Kevin Vallejos Noquea a Josh Emmet en el Primer Asalto!' author={null} text='¡Gillian Robertson Derrota a Amanda Lemos Por Decisión Unánime! ¡El español Hecher Sosa Debuta con Victoria!' date='14/03/2026' />
                <ArticlePreview img={ufc326} url='/eventos/ufc326' title='UFC 326: ¡Charles Oliveira Derrota a Max Holloway y es el Nuevo BMF!' author={null} text='¡Caio Borralho Derrota a Reiner De Ridder por Decisión Unánime! ¡Raúl Rosas Jr. Derrota a Rob Font por Decisión Unánime y Se Mete en los Rankings!' date='07/03/2026' />
                <ArticlePreview img={MorenoKavanagh} url='/eventos/fight-night-moreno-kavanagh' title='UFC México: ¡Loneer Kavanagh Derrota a Brandon Moreno por Decisión Unánime!' author={null} text='¡Ailín Pérez Derrota a Macy Chiasso por Decisión Unánime! ¡David Martínez Derrota a Marlon Chito Vera por Decisión Unánime! ¡King Green Noquea a Daniel Zellhuber en el Segundo Asalto!' date='28/02/2026' />
                <ArticlePreview img={stricklandVShernandez} url='/eventos/fight-night-strickland-hernandez' title='¡Sean Strickland Noquea a Anthony Hernandez en el Tercer Asalto!' author={null} text='¡Uros Medic Noquea a Geoff Neal en el Primer Asalto! ¡Melquizael Costa Noquea a Dan Ige en el Primer Asalto!' date='21/02/2026' />
                <ArticlePreview img={ufc325} url='/eventos/ufc325' title='UFC 325: ¡Alexander Volkanovski Derrota a Diego Lopes por Decisión Unánime y Sigue Siendo Campeón! ¡Benoit Saint Denis Noquea a Dan Hooker en el Segundo Asalto!' author={null} text='¡Mauricio Ruffy Noquea a Rafael Fiziev en el Segundo Asalto! ¡Quillan Salkilld Somete a Jamie Mullarkey en el Primer Asalto!' date='31/01/2026' />
                <ArticlePreview img={ufc324} url='/eventos/ufc324' title='¡Justin Gaethje Derrota a Paddy Pimblett y es Nuevo Campeón Interino! ¡Sean O&apos;Malley Derrota a Song Yadong Por Decisión Unánime!' author={null} text='¡Waldo Cortes Acosta Noquea a Derrick Lewis en el Segundo Asalto! ¡Jean Silva Derrota a Arnold Allen en La Pelea de la Noche! ¡Umar Nurmagomedov Derrota a Deiveson Figueiredo Por Decisión Unánime!' date='24/01/2026' />
                <ArticlePreview img={kapeRoyval} url='/eventos/fight-night-royval-kape' title='UFC Vegas 112: ¡Manel Kape Noquea a Brandon Royval en el Primer Asalto! ¡Kevin Vallejos Da un Nocaut Espectacular a Giga Chikadze en el Segundo Asalto!' author={null} text='¡Deiveson Figueiredo Derrota a Montel Jackson Por Decisión Dividida! ¡Joel Álvarez Domina y Derrota a Vicente Luque por Decisión Unánime!' date='13/12/2025' />
                <ArticlePreview img={ufc323} url='/eventos/ufc323' title='UFC 323: ¡Petr Yan Derrota a Merab Dvalishvili y es Nuevo Campeón de UFC! ¡A Alexandre Pantoja se le Sale el Codo de Lugar y Joshua Van es el Nuevo Campeón!' author={null} text='¡Tatsuro Taira Noquea a Brandon Moreno en el Segundo Asalto! ¡Payton Talbott Destruye a Henry Cejudo en su Pelea de Retiro!' date='06/12/2025' />
                <ArticlePreview img={ufc322} url='/eventos/ufc322' title='UFC 322: ¡Islam Makhachev Derrota a Jack Della Maddalena Por Decisión Unánime y es Doble Campeón! ¡Valentina Shevchenko Derrota a Zhang Weili Por Decisión Unánime!' author={null} text='¡Michael Morales Noquea a Sean Brady en el Primer Asalto! ¡Carlos Prates Noquea a Leon Edwards en el Segundo Asalto! ¡Benoit Saint Denis Noquea a Beneil Dariush en el Primer Asalto!' date='15/11/2025' />
                <ArticlePreview img={ufc321} url='/eventos/ufc321' title='UFC 321: ¡La pelea entre Tom Aspinall y Ciryl Gane Termina Sin Resultado por un Piquete De Ojo y Aspinall Sigue Siendo Campeón! ¡Mackenzie Dern Derrota a Virna Jandiroba y es Nueva Campeona!' author={null} text='¡Umar Nurmagomedov Derrota Mario Bautista por Decisión Unánime en una Victoria Dominante! ¡Alexander Volkov Derrota a Jailton Almeida por Decisión Dividida!' date='25/10/2025' />
                <ArticlePreview img={deridderAllen} url='/eventos/fight-night-deridder-allen' title='UFC Vancouever: ¡Brendan Allen Derrota a Reiner De Ridder Por Rendición en el Cuarto Asalto!' author={null} text='¡Mike Mallot Derrota a Kevin Holland Por Decisión Unánime! ¡Aiemann Zahabi Derrota a Marlon Vera por Decisión Dividida en una Pelea Cerradísima!' date='18/10/2025' />
                <ArticlePreview img={oliveiraGamrot} url='/eventos/fight-night-oliveira-gamrot' title='UFC Río: ¡Charles Oliveira Somete a Mateusz Gamrot en el Segundo Asalto!' author={null} text='¡Deiveson Figueiredo Derrota a Montel Jackson Por Decisión Dividida! ¡Joel Álvarez Domina y Derrota a Vicente Luque por Decisión Unánime!' date='11/10/2025' />
                <ArticlePreview img={ufc320} url='/eventos/ufc320' title='UFC 320: ¡Alex Pereira Noquea a Magomed Ankalaev en el Primer Asalto y Vuelve a Ser Campeón! ¡Merab Dvalishvili Derrota a Cory Sandhagen y Sigue Siendo Campeón!' author={null} text='¡Jiri Prochazka Noquea a Khalil Rountree en el Tercer Asalto en La Pelea de la Noche! ¡Youssef Zalal Somete a Josh Emmet en el Primer Asalto de la Pelea!' date='04/10/2025' />
                <ArticlePreview img={ulbergReyes} url='/eventos/fight-night-ulberg-reyes' title='UFC Perth: ¡Carlos Ulberg Noquea a Dominick Reyes en el Primer Asalto!' author={null} text='¡Jimmy Crute Somete a Ivan Erslan en el Primer Asalto! ¡Neil Magny Somete a Jake Matthews en el Tercer Asalto!' date='27/09/2025' />
                <ArticlePreview img={imavovBorralho} url='/eventos/fight-night-imavov-borralho' title='UFC Paris: ¡Nassourdine Imavov Derrota a Caio Borralho Por Decisión Unánime en La Pelea de la Noche!' author={null} text='¡Benoit Saint Denis Somete a Mauricio Ruffy en el Segundo Asalto! ¡Ante Delija Debuta con Nocaut ante Marcin Tybura!' date='06/09/2025' />
                <ArticlePreview img={walkerVSmingyang} url='/eventos/fight-night-walker-mingyang' title='UFC Shanghai: ¡Johnny Walker Noquea a Zhang Mingyang en el Segundo Asalto en China!' author={null} text='¡Aljamain Sterling Derrota Por Decisión Unánime a Brian Ortega 50-45! ¡Sergei Pavlovich Derrota a Waldo Cortes Acosta Por Decisión Unánime!' date='23/08/2025' />
                <ArticlePreview img={lopesSilva} url='/eventos/fight-night-lopes-silva' title='UFC Noche: ¡Diego Lopes Noquea a Jean Silva en el Segundo Asalto!' author={null} text='¡David Martínez Derrota Rob Font y se Mete Al Top 10 de la División!' date='13/09/2025' />
                <ArticlePreview img={ufc319} url='/eventos/ufc319' title='UFC 319: ¡Khamzat Chimaev Derrota a Dricus Du Plessis y es Nuevo Campeón de Peso Medio! ¡Lerone Murphy Deja KO al Debutante de UFC Aaron Pico!' author={null} text='¡Loopy Godínez Derrota a Jéssica Andrade por Decisión Unánime en un Peleón! ¡Carlos Prates Noquea a Geoff Neal en el Primer Asalto con un Codazo Giratorio!' date='17/08/2025' />
                <ArticlePreview img={dolidzeVShernandez} url='/eventos/fight-night-dolidze-hernandez' title='UFC Vegas 109: ¡Anthony Hernandez Somete a Roman Dolidze en el Cuarto Asalto de la Pelea!' author={null} text='¡Steve Erceg Derrota a Ode Osbourne Por Decisión Unánime! ¡Joselyne Edwards Noquea a Priscila Cachoeira en el Primer Asalto!' date='09/08/2025' />
                <ArticlePreview img={tairaVSpark} url='/eventos/fight-night-taira-park' title='UFC Vegas 108: ¡Tatsura Taira Soemte Hyunsung Park en el Segundo Asalto!' author={null} text='¡Los Argentinos Esteban Ribovics y Kevin Vallejos Protagonistas en la UFC Ganando las Mejores Peleas de la Noche!' date='02/08/2025' />
                <ArticlePreview img={whittakerVSderidder} url='/eventos/fight-night-whittaker-deridder' title='UFC Abu Dhabi: ¡Reiner De Ridder Derrota a Robert Whittaker En una Pelea Cerradísima!' author={null} text='¡Petr Yan Derrota de Forma Contundente a Marcus McGhee! ¡Shara Magomedov Vence Mar-André Barriault en la Pelea de la Noche!' date='26/07/2025' />
                <ArticlePreview img={ufc318} url='/eventos/ufc318' title='UFC 318: ¡Max Holloway Derrota a Dustin Poirier en su Retirada y Sigue Siendo el BMF!' author={null} text='¡Paulo Costa Regresa Mejor Que Nunca y Derrota Roman Kopylov! ¡Michael Johnson Derrota a Daniel Zellhuber por Decisión Unánime!' date='19/07/2025' />
            </section>
        </main>
    )
}