import Link from 'next/link'
import styles from './homeHero.module.css'
import Image from 'next/image'
/* IMAGES */
import prochazkaStirling from '@/assets/eventos/fight-night/0-150/16-30/prochazka-vs-stirling.webp'
import alexPereiraMecanico from '@/assets/articulos/0-100/80-90/alex_pereira-mecanico.webp'
import alexPereiraTribu from '@/assets/articulos/0-100/70-80/alex_pereira-tribu.webp'

export default function HomeHero () {
    return(
        <section className={styles.homehero}>
            <Link className={styles.homehero__bigArticle} href='/eventos/ufc-fight-night-prochazka-vs-stirling'>
                <Image className={styles.homehero__bigArticle__img} loading='eager' quality={75} src={prochazkaStirling} alt='' />
                <h2 className={styles.home__title}>UFC Qatar: ¡Navajo Stirling Noquea a Jiri Prochazka en el Segundo Asalto! ¡Kevin Vallejos Derrota a Aljamain Sterling por Decisión Unánime!</h2>
                <span>¡Dan Hooker Gana por Decisión Unánime y Brian Ortega se Retira! ¡Santiago Luna Derrota a Aleksandre Topuria por Decisión Dividida!</span>
            </Link>
            <Link className={`${styles.homehero__article} ${styles.normal2}`} href='/articulos/alex-pereira-mecanico'>
                <Image className={styles.homehero__article__img} quality={50} src={alexPereiraMecanico} alt='' />
                <article className={styles.homehero__article__container}>
                    <h2 className={styles.homehero__title}>Alex Pereira: De Mecánico Alcoholico en Sao Paulo a ¿Triple Campeón de UFC?</h2>
                    <p>La historia de superación de Alex Pereira, quien entrenó para superar su alcoholismo, y abandonó su taller mecánico para ser campeón de Kickboxing y de la UFC.</p>
                    <div className={styles.homehero__article__info}>
                        <h4>FULLMMA</h4>
                        <p>06/06/2026</p>
                    </div>
                </article>
            </Link>
            <Link className={`${styles.homehero__article} ${styles.normal1}`} href='/articulos/alex-pereira-tribu'>
                <Image className={styles.homehero__article__img} quality={50} src={alexPereiraTribu} alt='' />
                <article className={styles.homehero__article__container}>
                    <h2 className={styles.homehero__title}>¿Cuál es la Tribu de Alex Pereira?</h2>
                    <p>El origen de Alex Pereira y su relación la tribu indigena brasileña Pataxó, de la que es descendiente</p>
                    <div className={styles.homehero__article__info}>
                        <h4>FULLMMA</h4>
                        <p>09/09/2025</p>
                    </div>
                </article>
            </Link>
        </section>
    )
}