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
    description: "",
    openGraph: {
        images: '',
        title: 'UFC 335: ¡Charles Olivera vs Diego Lopes!',
        description: "",
        url: 'https://fullmma.org/eventos/ufc335'
    }
}

export default function UFC335 () {
    return(
        <main>
            <ArticleHero title="UFC 335: ¡Charles Oliveira vs Diego Lopes! ¡Alex Pereira vs Sergei Pavlovich!" subtitle='¡Brandon Moreno vs Charles Johnson! ¡King Green vs Jared Gordon!' image={hero} date='2026-12-12' author={null} updatedDate={null} />
            <section className={styles.article__container}>
                <article className={styles.article}>
                    <p>Último evento de UFC del año, y que mejor manera de cerrarlo  que un con una pelea por el BMF de la UFC, entre el actual campeón brasileño <Link href='/peleadores/charles-oliveira'>Charles Oliveira</Link> y su compatriota <Link href='/peleadores/diego-lopes'>Diego Lopes</Link> que sube de división para enfrentarlo en las 155lbs. Teniendo además una peleea coestelar espectacular, entre el excampeón de peso medio y peso semipesado <Link href='/peleadores/alex-pereira'>Alex Pereira</Link> que busca una victoria que le permita luchar por ser el primer triple campeón de la historia enfrentando al peligrosísimo luchador ruso <Link href='/peleadores/sergei-pavlovich'>Sergei Pavlovich</Link>. </p>
                    <p>Además tendremos importante presencia latina el día de hoy, con el excampeón mexicano <Link href='/peleadores/brandon-moreno'>Brandon Moreno</Link> enfrentando al estadounidense <b>Charles Johnson</b> en la cartelera estelar. Teniendo también al chileno <b>Chris Ewert</b> abriendo la cartelera estelar al enfrentando al estadounidense <b>Damian Pinas</b> en peso semipesado. Y teniendo la primer pelea de la noche va a estar el peruano <b>Nilson Rojas</b>, que en peso mosca enfrentará al brasileño <b>Roque Conceicao</b>. </p>
                    <h2 className={styles.article__fightsHierarchy}>Primeros Preliminares</h2>
                    <h2></h2>
                    <p></p>
                    {/* <h2 className={styles.article__fightsHierarchy}>Preliminares</h2>
                    <h2></h2>
                    <p></p>
                    <h2 className={styles.article__fightsHierarchy}>Cartelera Estelar</h2>
                    <h2></h2>
                    <p></p> */}
                    <EndArticle />
                </article>
                <AsideChamps />
            </section>
            <ArticlesFooter />
        </main>
    )
}