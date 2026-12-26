"use client";
import { useRef, useState } from "react";

export default function Home({hasPhoto}:{hasPhoto:boolean}) {
  const [opened,setOpened]=useState(false);
  const letterRef=useRef<HTMLElement>(null);
  const [gifts,setGifts]=useState<number[]>([]);
  const [wish,setWish]=useState(false);
  const [hugs,setHugs]=useState(0);
  const giftsData=[
    {n:"01",icon:"✧",title:"Para tus días buenos",description:"Que nunca te falten motivos para reír, historias que contar y esas pequeñas cosas que te hacen ilusión. Me encanta cuando te veo feliz."},
    {n:"02",icon:"☾",title:"Para tus días difíciles",description:"No tienes que estar bien todo el tiempo. Ojalá encuentres calma cuando la necesites, y cuando quieras platicar, aquí hay alguien que desea escucharte con el corazón."},
    {n:"03",icon:"♡",title:"Para cuando me extrañes",description:"Cierra los ojitos un segundo e imagina que estoy a tu lado, dándote un abrazo enorme de esos que no tienen prisa. Te mando uno hasta donde estés."},
    {n:"04",icon:"❋",title:"Para tus sueños",description:"Deseo que cada paso que des te acerque a la vida que quieres. Que encuentres oportunidades, tranquilidad y personas que celebren lo bonita que eres por dentro."},
    {n:"05",icon:"✦",title:"Para nuestras ocurrencias",description:"Por los stickers, los chistes, las conversaciones larguísimas, los apodos raros y todas esas tonterías que terminan siendo nuestras favoritas."},
    {n:"06",icon:"❥",title:"Para hoy",description:"Disfruta esta Navidad a tu manera, mi preciosa. Come algo rico, abrígate, ríe mucho y disfruta cada ratito de tu día."}
  ];
  function openGift(i:number){setGifts(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i]);}
  function sendHug(){setHugs(n=>n+1);}

  function reveal(){setOpened(true);setTimeout(()=>letterRef.current?.scrollIntoView({behavior:"smooth",block:"start"}),80);}
  return (
    <main>
      <div className="snow" aria-hidden="true">{Array.from({length:36},(_,i)=><i key={i} style={{left:((i*37+13)%100)+"%",animationDelay:-(i*1.27%19)+"s",animationDuration:(12+i%11)+"s",width:(2+i%4)+"px",height:(2+i%4)+"px",opacity:0.25+(i%5)*0.12}}/>)}</div>
      <header className="top"><span className="seal-mini">A <span>♡</span> Z</span><time>25 DICIEMBRE · 2026</time></header>
      <section className="hero">
        <div className="hero-image" aria-hidden="true"/>
        <div className="ornament a" aria-hidden="true"><span/></div><div className="ornament b" aria-hidden="true"><span/></div><div className="ornament c" aria-hidden="true"><span/></div>
        <div className="hero-content">
          <div className="star" aria-hidden="true">✦</div>
          <p className="eyebrow">UNA NAVIDAD CONTIGO</p>
          <h1>Feliz Navidad,<br/><em>mi niña.</em></h1>
          <p className="intro">Hay regalos que no caben debajo del árbol. Este es uno de ellos: un pedacito de mi corazón, hecho especialmente para ti.</p>
          <button className="primary" onClick={reveal}>Abrir mi regalito <span aria-hidden="true">♡</span></button>
          <p className="signature-small">De Alex, para su preciosa</p>
        </div>
        <div className="bottom-lights" aria-hidden="true"/>
      </section>
      <section className="gift-intro"><span className="tiny-star">✦</span><h2>No quería dejar pasar esta Navidad<br/>sin regalarte algo <em>hecho por mí.</em></h2><p>Aunque hoy no tenga una cajita que entregarte, quería dedicarte tiempo, palabras y un lugar donde podamos guardar algo bonito de nosotros. Ojalá este pequeño detalle te saque una sonrisa.</p></section>
      <section ref={letterRef} className={"letter-section "+(opened?"revealed":"")} id="carta">
        <div className="letter-top"><p className="eyebrow">EL PRIMER REGALITO</p><h2>Una carta, solo para ti</h2><p>Unas palabras que quería dejarte esta Navidad.</p></div>
        {!opened ? <button className="envelope" onClick={reveal}><div className="envelope-inner"><span className="wax">♡</span><span>Para mi niña hermosa</span><small>Toca para abrir la carta</small></div></button> : <div className="paper">
          <div className="paper-decoration">✧</div>
          <p className="eyebrow dark">25 DE DICIEMBRE DE 2026</p>
          <h2>Mi niña hermosa,</h2>
          <p>Esta Navidad quería regalarte algo diferente. Algo que no se pudiera comprar, que tuviera un poquito de mí y mucho de lo bonito que deseo para ti.</p>
          <p>Gracias por todos esos ratitos en los que el tiempo se nos va volando: las llamadas que duran horas, las pláticas de cualquier cosa, las risas, las ocurrencias y hasta nuestros stickers raros. Me gusta poder compartir contigo tanto los momentos especiales como los más sencillos.</p>
          <p>Me encanta cuando sonríes, cuando me cuentas cómo te fue, cuando te emocionas por algo y cuando me haces reír sin siquiera intentarlo. Eres una persona muy especial para mí, y quiero que hoy lo recuerdes.</p>
          <p>Deseo que esta Navidad te traiga paz, que disfrutes a tu familia, que te abracen mucho y que nunca te falten motivos para sonreír. Ojalá la vida te devuelva todo lo bonito que tienes para ofrecer.</p>
          <p>También deseo que podamos seguir compartiendo momentos, escuchándonos con calma, conociéndonos y creando recuerdos que nos hagan felices. Sin prisa, disfrutando las pequeñas cosas.</p>
          <p>Gracias por formar parte de mi vida, Zaira. Te mando un abrazo enorme, un besito y todo mi cariño desde aquí hasta donde estés.</p>
          <p className="signed">Feliz Navidad, mi amor.<br/><strong>Alex ♡</strong></p>
        </div>}
      </section>
      <section className="little-things">
        <div className="section-head"><p className="eyebrow">LAS COSITAS QUE ME GUSTAN DE NOSOTROS</p><h2>Lo bonito está en los detalles.</h2><p>No siempre son los grandes planes. A veces son esos pequeños momentos que se quedan conmigo.</p></div>
        <div className="moments">
          <article><div className="moment-icon">☾</div><h3>Nuestras llamadas</h3><p>Esas horas platicando de todo y de nada, cuando la distancia se siente un poquito más pequeña.</p></article>
          <article><div className="moment-icon">♡</div><h3>Cuando nos vemos</h3><p>Los días en que por fin podemos estar cerquita, salir a algún lugar y dejar que el tiempo pase.</p></article>
          <article><div className="moment-icon">✿</div><h3>Nuestras tonterías</h3><p>Los «amorg», los «chi», los stickers y todas esas pequeñas cosas que me hacen sonreír.</p></article>
        </div>
      </section>
      <section className="gift-section" id="regalitos">
        <div className="section-head"><p className="eyebrow">SEIS REGALITOS GUARDADOS</p><h2>Abre uno cuando quieras.</h2><p>Cada cajita tiene algo que me gustaría decirte. Puedes abrirlas en el orden que tú quieras.</p><div className="progress" aria-live="polite">{gifts.length} de 6 regalitos abiertos <span>{Array.from({length:6},(_,i)=><i key={i} className={gifts.includes(i)?"on":""}/>)}</span></div></div>
        <div className="gift-grid">{giftsData.map((gift,i)=><button key={gift.n} className={"gift-card "+(gifts.includes(i)?"is-open":"")} onClick={()=>openGift(i)} aria-expanded={gifts.includes(i)}><span className="gift-ribbon" aria-hidden="true"/><span className="gift-icon" aria-hidden="true">{gift.icon}</span><h3>{gift.title}</h3>{gifts.includes(i)?<p>{gift.description}</p>:<span className="gift-hint">Abrir regalito</span>}</button>)}</div>
      </section>
      <section className="hug-section"><div className="hug-card"><div className="hug-heart" key={hugs} aria-hidden="true">♡</div><p className="eyebrow">UN ABRAZO A LA DISTANCIA</p><h2>Si pudiera estar ahí...</h2><p>Te abrazaría tantito, te daría un besito en la frente y te diría lo bonita que te ves sonriendo. Mientras tanto, te dejo uno virtual, mi amorg.</p><button className="primary" onClick={sendHug}>{hugs?"Otro abrazote":"Recibir mi abrazote"} <span>♡</span></button><div className="hug-message" aria-live="polite">{hugs>0?"¡Apapacho enviado! Con mucho amor, Alex.":""}</div></div></section>
      <section className="memory" id="recuerdo">
        <p className="eyebrow">UN PEDACITO DE NOSOTROS</p>
        <h2>Nuestra foto de Navidad</h2>
        <p className="memory-copy">Hay momentos que merecen quedarse para siempre. Este espacio es para la foto que nos tomemos juntos.</p>
        <div className="polaroid">
          <span className="tape" aria-hidden="true"/>
          <div className="photo-frame">
            {hasPhoto ? <img src="/api/memory" alt="Nuestro recuerdo de Navidad" /> : <div className="placeholder"><div className="camera-icon" aria-hidden="true"><span/></div><strong>Nuestro próximo recuerdo</strong><span>Un momento, dos sonrisas.</span></div>}
          </div>
          <div className="caption">Navidad 2026 · Alex & Zaira <span>♡</span></div>
        </div>
        <p className="privacy">Un recuerdo privado, para compartir entre los dos.</p>
      </section>
      <section className="wish-section"><div className="wish-glow" aria-hidden="true"/><div className={"wish-star "+(wish?"lit":"")} aria-hidden="true">✦</div><p className="eyebrow">LA ESTRELLITA DE NAVIDAD</p><h2>Pide un deseo, preciosa.</h2><p>Cierra los ojos un segundo y piensa en algo que te gustaría que la vida te regalara. No tienes que decirme cuál es; es solamente tuyo.</p><button className="secondary" onClick={()=>setWish(true)} disabled={wish}>{wish?"Tu deseo ya brilla":"Ya pedí mi deseo"}</button>{wish&&<p className="wish-result" aria-live="polite">Que la vida te sorprenda con cosas bonitas. ✨</p>}</section>
      <footer><span>✦</span><p>Que esta Navidad sea el inicio de muchos recuerdos bonitos.</p><small>Hecho con cariño, tiempo y un poquito de magia, para ti, Zaira.<br/><b>Alex ♡</b></small></footer>
    </main>
  );
}
