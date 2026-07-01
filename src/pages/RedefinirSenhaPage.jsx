import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { authService } from '../services/resources.js';
import { getErrorMessage } from '../services/api.js';
import { useNotification } from '../context/NotificationContext.jsx';

export default function RedefinirSenhaPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showSuccess, showError } = useNotification();
  const [form, setForm] = useState({
    token: searchParams.get('token') || '',
    novaSenha: '',
    confirmarSenha: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.novaSenha !== form.confirmarSenha) {
      showError('As senhas não coincidem');
      return;
    }

    setLoading(true);

    try {
      const { data } = await authService.redefinirSenha({
        token: form.token,
        novaSenha: form.novaSenha,
      });
      showSuccess(data.message);
      navigate('/login');
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="card card-shadow p-4" style={{ width: '100%', maxWidth: 420 }}>
        <h2 className="mb-1">Redefinir senha</h2>
        <p className="text-muted mb-4">Informe o token recebido e sua nova senha.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Token</label>
            <input
              className="form-control"
              value={form.token}
              onChange={(e) => setForm({ ...form, token: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Nova senha</label>
            <input
              type="password"
              className="form-control"
              value={form.novaSenha}
              onChange={(e) => setForm({ ...form, novaSenha: e.target.value })}
              minLength={6}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Confirmar nova senha</label>
            <input
              type="password"
              className="form-control"
              value={form.confirmarSenha}
              onChange={(e) => setForm({ ...form, confirmarSenha: e.target.value })}
              minLength={6}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Salvando...' : 'Redefinir senha'}
          </button>
        </form>

        <p className="mt-3 mb-0 text-center">
          <Link to="/login">Voltar ao login</Link>
        </p>
      </div>
    </div>
  );
}
