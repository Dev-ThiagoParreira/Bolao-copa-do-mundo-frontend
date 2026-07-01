import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/resources.js';
import { getErrorMessage } from '../services/api.js';
import { useNotification } from '../context/NotificationContext.jsx';

export default function EsqueciSenhaPage() {
  const { showSuccess, showError } = useNotification();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [linkRedefinicao, setLinkRedefinicao] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setLinkRedefinicao('');

    try {
      const { data } = await authService.esqueciSenha({ email });
      showSuccess(data.message);
      if (data.data?.linkRedefinicao) {
        setLinkRedefinicao(data.data.linkRedefinicao);
      }
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="card card-shadow p-4" style={{ width: '100%', maxWidth: 480 }}>
        <h2 className="mb-1">Esqueci minha senha</h2>
        <p className="text-muted mb-4">
          Informe seu e-mail cadastrado. Em produção, enviaríamos um link por e-mail; em desenvolvimento,
          o link aparece abaixo para teste.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">E-mail</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Enviando...' : 'Solicitar redefinição'}
          </button>
        </form>

        {linkRedefinicao && (
          <div className="alert alert-info mt-3 mb-0">
            <strong>Link de redefinição (demo):</strong>
            <div className="mt-2">
              <a href={linkRedefinicao}>Abrir página de redefinição</a>
            </div>
          </div>
        )}

        <p className="mt-3 mb-0 text-center">
          <Link to="/login">Voltar ao login</Link>
        </p>
      </div>
    </div>
  );
}
