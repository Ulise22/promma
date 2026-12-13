import styles from '@/app/eventos/components/articleEvents.module.css'
import ArticleHero from '@/app/articulos/components/ArticleHero'
import Link from 'next/link'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
/* Images */
import hero from '@/assets/eventos/ufc/0-150/16-30/ufc335.webp'

const AsideChamps = dynamic(() => import('@/app/components/asides/AsideChamps'))
const EndArticle = dynamic(() => import('@/app/components/EndArticle'))
const ArticlesFooter = dynamic(() => import('@/app/components/recomendedArticles/ArticlesFooter'))

export const metadata: Metadata = {
    title: 'UFC 335: ¡Charles Olivera vs Diego Lopes!',
    description: "Último evento de UFC del año con la pelea por el BMF entre Charles Oliveira y Diego Lopes. Y con la pelea coestelar siendo entre Alex Pereira y Sergei Pavlovich.",
    openGraph: {
        images: 'https://fullmma.org/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fufc335.7bf65016.webp&w=828&q=65',
        title: 'UFC 335: ¡Charles Olivera vs Diego Lopes!',
        description: "Último evento de UFC del año con la pelea por el BMF entre Charles Oliveira y Diego Lopes. Y con la pelea coestelar siendo entre Alex Pereira y Sergei Pavlovich.",
        url: 'https://fullmma.org/eventos/ufc335'
    }
}

export default function UFC335 () {
    return(
        <main>
            <ArticleHero title="UFC 335: ¡Diego Lopes Noquea a Charles Oliveira y Es Nuevo BMF! ¡Alex Pereira Noquea a Sergei Pavlovich en el Segundo Asalto y Busca el Tercer Cinturón!" subtitle='¡Brandon Moreno Derrota a Charles Johnson por Decisión Unánime! ¡Jared Gordon Derrota a King Green por Decisión Unánime!' image={hero} date='2026-12-12' author={null} updatedDate='2026-12-13' />
            <section className={styles.article__container}>
                <article className={styles.article}>
                    <p>Último evento de UFC del año, y que mejor manera de cerrarlo  que un con una pelea por el BMF de la UFC, entre el actual campeón brasileño <Link href='/peleadores/charles-oliveira'>Charles Oliveira</Link> y su compatriota <Link href='/peleadores/diego-lopes'>Diego Lopes</Link> que sube de división para enfrentarlo en las 155lbs. Teniendo además una peleea coestelar espectacular, entre el excampeón de peso medio y peso semipesado <Link href='/peleadores/alex-pereira'>Alex Pereira</Link> que busca una victoria que le permita luchar por ser el primer triple campeón de la historia enfrentando al peligrosísimo luchador ruso <Link href='/peleadores/sergei-pavlovich'>Sergei Pavlovich</Link>. </p>
                    <p>Además tendremos importante presencia latina el día de hoy, con el excampeón mexicano <Link href='/peleadores/brandon-moreno'>Brandon Moreno</Link> enfrentando al estadounidense <b>Charles Johnson</b> en la cartelera estelar. Teniendo también al chileno <b>Chris Ewert</b> abriendo la cartelera estelar al enfrentando al estadounidense <b>Damian Pinas</b> en peso semipesado. Y teniendo la primer pelea de la noche va a estar el peruano <b>Nilson Rojas</b>, que en peso mosca enfrentará al brasileño <b>Roque Conceicao</b>. </p>
                    <h2 className={styles.article__fightsHierarchy}>Primeros Preliminares</h2>
                    <h2>Roque Conceicao Derrota a Nilson Rojas por Decisión Unánime</h2>
                    <p>Electrizante primer combate de la noche, con un <b>Nilson Rojas</b> que arrancó con todo, golpeando y lastimando enormemente a su rival, dando la sensación de estar cerca del nocaut. Lamentablemente el peruano no fue capaz de mantener este ritmo tan frenético y agresivo, siendo superado por un <b>Roque Conceicao</b> que fue de menos a más, finalizando el combate con más del doble de golpes que su rival, con un control y dominio total en el suelo, y dando la sensación de que con un poco más de suerte podría haber finalizado a su oponente. De esta manera, el brasileño se lleva la primer victoria de la noche por decisión unánime. </p>
                    <h2>Angela Hill Derrota a Shanelle Dyer por Decisión Unánime</h2>
                    <p>Gran pelea entre estas 2 guerreras de Estados Unidos e Inglaterra, con la veterana americana <b>Angela Hill</b> siendo quien se llevó la victoria, al conectar los mejores golpes y estar cerca de conseguir el nocaut en el segundo asalto, convenciendo a los jueces de forma unánime de darle la victoria. </p>
                    <h2>John Yannis Derrota a Malcolm Wellmaker por Decisión Dividida</h2>
                    <p>Lindo combate el que acabamos de presenciar, que se mantuvo practicamente en su totalidad de pie, con ambos luchadores mostrando que no tenían miedo intercambiar golpes. Debido a esto fue difícil puntuar el enfrentamiento, con el estadounidense <b>John Yannis</b> siendo que finalmente se lleva la victoria por decisión dividida. </p>
                    <h2>Michelle Montague Derrota a Jacqueline Cavalcanti por TKO en el segundo asalto</h2>
                    <p>Brutal manera de llevarse la victoria para la neozelandesa <b>Michelle Montague</b>, quien en un combate que parecía estar perdiendo, siendo golpeada en cantidad por su rival portuguesa, fue capaz de encontrar una llave de pie, que al intentar tirarla al suelo, terminaría dislocando el brazo de su rival, sacándole el codo de lugar y obligando al árbitro a parar la pelea, llevándose de esta manera la victoria por TKO en el segundo asalto.</p>
                    <h2 className={styles.article__fightsHierarchy}>Preliminares</h2>
                    <h2>Junior Tafa Noquea a Quentin Pasley en el Primer Asalto</h2>
                    <p>Primer nocaut de la noche de la mano del australiano <b>Junior Tafa</b> que con una combinación de 2 golpes, con un recto de derecha y luego un golpe de izquierda avanzando hacia adelante, fue capaz de tumbar al estadounidense <b>Quentin Pasley</b>, para llevarse la victoria por TKO en el primer asalto. </p>
                    <h2>Cody Haddon Somete a Chris Gutierrez en el Segundo Asalto</h2>
                    <p>Buena victoria para el australiano <b>Cody Haddon</b>, quien en un combate intenso, fue capaz de tomar la espalda de su rival americano y conectar un mataleón en el segundo asalto para someterlo y obtener así su tercer victoria consecutiva en la UFC. </p>
                    <h2>Chase Hooper y Chris Padilla Termina Sin Resultado</h2>
                    <p>Triste manera de acabar el combate, viéndose finalizado antes de tiempo en el segundo asalto, debido a que el estadounidense de ascendencia mexicana <b>Chris Padilla</b> recibió un rodillazo de <b>Chase Hooper</b> en las zonas bajas, que del dolor le impidió continuar con el combate, aún después de pasados los 5 minutos reglamentarios para intentar recuperarse. Debido a esto el combate termina sin resultado. </p>
                    <h2>Ethyn Ewing Derrota a Kyler Pillips por Decisión Unánime</h2>
                    <p>Buenísima victoria por parte del estadoundiense <b>Ethyn Ewing</b>, quien fue capaz de dominar completamente a su rival y compatriota <b>Kyler Phillips</b>, con un striking excepcional que tuvo contra la reja a su oponente, especialmente durante el úlimo asalto. De esta forma, Ewing se lleva la victoria por decisión unánime y obtiene su tercer victoria consecutiva en la UFC. </p>
                    <h2 className={styles.article__fightsHierarchy}>Cartelera Estelar</h2>
                    <h2>Damian Pinas Noquea a Chris Ewert en el Primer Asalto</h2>
                    <p>Brutal manera de iniciar esta cartelera estelar, con un chileno <b>Chris Ewert</b> que había iniciado el combate de forma fabulosa, pateando y conectando varios goleps al luchador de Aruba, pero que finalmente sufrió una mano derecha pontente que tardó en hacer efecto, provocando que cayera noqueado con 3 segundos de delay. De esta forma, <b>Damian Pinas</b> se lleva la victoria por nocaut en el primer asalto. </p>
                    <h2>Jared Gordon Derrota a King Green por Decisión Unánime</h2>
                    <p>Gran pelea la que nos dieron estos 2 luchadores estadounidenses, que a punto estuvo de acabar de forma anticlimática, luego de que <b>King Green</b> le hiciera un piquete de ojos a <b>Jared Gordon</b> que le valió una quita de puntos, y que estuvo a punto de dejar a su rival fuera del combate. Finalmente Gordon decidió continuar a pesar de que iba a tener la visión disminuida, y luchó como un guerrero, golpeando su camino hasta la victoria, obteniéndola por decisión unánime luego de 3 asaltos. </p>
                    <h2>Brandon Moreno Derrota a Charles Johnson por Decisión Unánime</h2>
                    <p>Genial manera de cerrar el año para el excampeón mexicano <Link href='/peleadores/brandon-moreno'>Brandon Moreno</Link>, quien ante un rival complicado como lo es <b>Charles Johnson</b> fue capaz de dominarlo de principio a fin, con un striking certero en el que conectaba muchísimos más golpes que su rival, practicamente sin recibir daño de su rival. De esta forma se lleva una victoria contundente por decisión unánime. </p>
                    <h2>Alex Pereira Noquea a Sergei Pavlovich en el Segundo Asalto</h2>
                    <p>Impresionante lo que acaba de hacer el brasileño <Link href='/peleadores/alex-pereira'>Alex Pereira</Link>, quien ya fue campeón de 2 divisiones diferentes de la UFC, y que ahora acaba de ganar por KO ante uno de los peleadores más peligrosos de peso pesado como lo es <Link href='/peleadores/sergei-pavlovich'>Sergei Pavlovich</Link>, a quien con 2 golpes mortales tumbó al suelo. </p>
                    <p>De esta forma Alex se llevó la victoria por KO en el segundo asalto, pero más importante, demostró que también es un peso pesado, y que tiene chaces muy reales de convertirse en el primer triple campeón de la historia de la UFC, sin dudas ganándose su oportunidad de conseguirlo en una revancha frente al francés <Link href='/peleadores/ciryl-gane'>Ciryl Gane</Link>. </p>
                    <h2>Diego Lopes Noquea a Charles Oliveira en el Primer Asalto y Se Convierte en Nuevo BMF</h2>
                    <p>Brutal manera de llevarse la victoria por parte de <Link href='/peleadores/diego-lopes'>Diego Lopes</Link>, quien en menos de un minuto fue capaz de encontrar un gancho de izquierda que dejaría KO a su compatriota <Link href='/peleadores/charles-oliveira'>Charles Oliveira</Link>, llevándose la victoria por KO en el primer asalto y haciéndole honor a su nuevo título, ganando como un auténtico BMF.</p>
                    <p>De esta manera, Lopes suma una leyenda a su récord, gana uno de los cinturones más codiciados de la UFC, y se mete de lleno en la élite de una división que ya de por si está muy cargado, como lo son los pesos ligeros.</p>
                    <EndArticle />
                </article>
                <AsideChamps />
            </section>
            <ArticlesFooter />
        </main>
    )
}