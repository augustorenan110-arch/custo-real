import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

const FACE_URL =
  'https://media.base44.com/images/public/6ad9f17a4227cd1a92e98f25/8c1da1971d6649293453e819b5a9f96b_generated_image.png';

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
            <Image
              src={FACE_URL}
              alt="Funcionário fazendo registro de ponto por reconhecimento facial"
              fittingType="fill"
              className="mku-face-photo"
            />
            <div className="mku-face-grid" />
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