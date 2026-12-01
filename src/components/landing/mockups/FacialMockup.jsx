import { Link } from 'react-router-dom';

export default function FacialMockup({ to }) {
  return (
    <Link to={to} className="mku" aria-label="Conhecer Ponto Facial">
      <div className="mku-phone mku-facial">
        <div className="mku-screen mku-facial-screen">
          <div className="mku-facial-hd">
            <span className="mku-facial-ic" />
            <span>Reconhecimento facial</span>
          </div>
          <div className="mku-face">
            <div className="mku-face-grid" />
            <div className="mku-face-avatar" />
            <div className="mku-face-scan" />
            <div className="mku-face-check">✓ Autenticado</div>
          </div>
          <div className="mku-facial-ft">Correspondência 98,7% • Verificado</div>
        </div>
      </div>
      <div className="mku-facial-ring" aria-hidden="true" />
    </Link>
  );
}