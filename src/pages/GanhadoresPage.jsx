import { useEffect, useState } from 'react';
import { campanhaService } from '../services/resources.js';
import { getErrorMessage } from '../services/api.js';
import { useNotification } from '../context/NotificationContext.jsx';
import { getConfrontoLabel, getOpcaoLabel } from '../utils/campanhaJogo.js';

function CampanhaGanhadores({ campanha }) {
  const [detalhe, setDetalhe] = useState(null);
  const { showError } = useNotification();

  useEffect(() => {
    async function load() {
      try {
        const { data } = await campanhaService.ganhadores(campanha.id);
        setDetalhe(data.data);
      } catch (error) {
        showError(getErrorMessage(error));
      }
    }
    load();
  }, [campanha.id, showError]);

  const temPlacar = campanha.placarTimeA !== null && campanha.placarTimeB !== null;
  const ganhadores = detalhe?.ganhadores || [];
  const opcaoVencedora = detalhe?.opcaoVencedora;

  return (
    <div className="card card-shadow mb-3">
      <div className="card-header d-flex justify-content-between align-items-center">
        <div>
          <strong>{getConfrontoLabel(campanha)}</strong>
          {temPlacar && (
            <span className="ms-2 text-muted">
              {campanha.placarTimeA} x {campanha.placarTimeB}
            </span>
          )}
        </div>
        {opcaoVencedora && (
          <span className="badge text-bg-primary">
            {getOpcaoLabel(opcaoVencedora, campanha)}
          </span>
        )}
      </div>
      <div className="card-body">
        {ganhadores.length === 0 ? (
          <p className="text-muted mb-0">Nenhum ganhador confirmado para este confronto.</p>
        ) : (
          <ul className="list-group list-group-flush">
            {ganhadores.map((ganhador) => (
              <li
                key={ganhador.apostaId}
                className="list-group-item d-flex justify-content-between align-items-center px-0"
              >
                <span>
                  <span className="me-2">🏆</span>
                  {ganhador.usuario.nome}
                </span>
                <small className="text-muted">{ganhador.usuario.email}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function GanhadoresPage() {
  const { showError } = useNotification();
  const [apuradas, setApuradas] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await campanhaService.list();
        setApuradas(data.data.filter((campanha) => campanha.status === 'APURADA'));
      } catch (error) {
        showError(getErrorMessage(error));
      }
    }
    load();
  }, [showError]);

  return (
    <div>
      <h2>Ganhadores</h2>
      <p className="text-muted">
        Usuários que acertaram o resultado de cada confronto já apurado. Considera apenas apostas confirmadas
        pelo administrador.
      </p>

      {apuradas.length === 0 ? (
        <p className="text-muted">Ainda não há confrontos apurados.</p>
      ) : (
        apuradas.map((campanha) => <CampanhaGanhadores key={campanha.id} campanha={campanha} />)
      )}
    </div>
  );
}
