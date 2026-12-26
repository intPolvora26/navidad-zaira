import Gift from "./Gift";
import { hasMemoryPhoto } from "../lib/memory";
import { authorized, getAccessCode } from "../lib/session";
export const dynamic = "force-dynamic";
export default async function Page({searchParams}:{searchParams:Promise<{error?:string}>}) {
  if (await authorized()) return <Gift hasPhoto={await hasMemoryPhoto()}/>;
  const {error} = await searchParams;
  const configured = !!getAccessCode();
  return <main className="lock-screen">
    <div className="lock-background"/>
    <section className="lock-card">
      <div className="star" aria-hidden="true">✦</div>
      <p className="eyebrow">UNA NAVIDAD CONTIGO</p>
      <h1>Un regalito<br/><em>solo para ti.</em></h1>
      {configured ? <>
        <p>Introduce nuestro código secreto para abrirlo.</p>
        <form action="/api/login" method="post">
          <label htmlFor="code">Código secreto</label>
          <input id="code" name="code" type="password" required autoComplete="current-password" maxLength={200} placeholder="Nuestro código"/>
          <button className="primary" type="submit">Abrir mi regalo ♡</button>
        </form>
        {error && <p className="lock-error" role="alert">El código no es correcto. Inténtalo de nuevo.</p>}
      </> : <p>El regalo todavía se está preparando. Configura ACCESS_CODE para abrirlo.</p>}
    </section>
  </main>;
}
