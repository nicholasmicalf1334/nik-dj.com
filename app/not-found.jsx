import Logo from "./components/Logo";

export default function NotFound() {
  return (
    <main className="notfound">
      <Logo className="hero-logo" />
      <p className="label">404 <i>//</i> Wrong room</p>
      <a href="/" className="btn">Back to the floor</a>
    </main>
  );
}
