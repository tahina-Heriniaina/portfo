import React from 'react';
import { Section, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import Button from '../../styles/GlobalComponents/Button';
import { LeftSection } from './HeroStyles';

const Hero = (props) => (
  <Section 
    row 
    nopadding 
    style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      gap: '150px',         // 👉 espace horizontal
      padding: '40px 0'   // 👉 espace vertical (haut/bas)
    }}
  >
    {/* Partie gauche = Texte */}
    <LeftSection style={{ flex: 1 }}>
      <SectionTitle main>
        Bienvenue sur <br />
        mon portfolio !
      </SectionTitle>
      <SectionText>
        Je suis un jeune étudiant en informatique à l`Ecole Nationale
        D`Informatique, passionné par le génie logiciel et les bases de données.
        Je m'intéresse particulièrement au développement en Java ainsi qu'aux
        technologies JavaScript comme React. Mon objectif : apprendre, créer et
        évoluer dans le monde du développement logiciel et devenir un grand
        développeur.
      </SectionText>
      <Button onClick={props.handleClick}>Lire</Button>
    </LeftSection>

    {/* Partie droite = Image */}
    <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
      <img 
        src="/images/5.jpg" 
        alt="Photo de profil"
        style={{
          width: "420px",      // 👉 taille agrandie
          height: "420px", 
          objectFit: "cover",
          borderRadius: "20px" // 👉 carré arrondi (mets 50% pour cercle)
        }}
      />
    </div>
  </Section>
);

export default Hero;
