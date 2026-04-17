import perfil1 from '../img/perfil1.png';
const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <p className="accent-text">Olá, eu sou</p>
        <h1>Nelinho Lemos de S Moura</h1>
        <h2 className="subtitle">Músico e Produtor Musical</h2>
        <a href="#contato" className="btn-primary">Contrate-me</a>
      </div>
      <div className="hero-image">
        <img src={perfil1} alt="Foto de Perfil" />
      </div>
    </section>
  );
};

export default Hero;