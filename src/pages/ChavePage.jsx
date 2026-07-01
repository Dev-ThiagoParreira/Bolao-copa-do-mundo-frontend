import { useEffect, useState } from 'react';
import { campanhaService } from '../services/resources.js';
import { getErrorMessage } from '../services/api.js';
import { useNotification } from '../context/NotificationContext.jsx';
import { getOpcaoLabel } from '../utils/campanhaJogo.js';

function statusInfo(status) {
  switch (status) {
    case 'APURADA':
      return { texto: 'Encerrado', classe: 'text-bg-secondary' };
    case 'ENCERRADA':
      return { texto: 'Em andamento', classe: 'text-bg-warning text-dark' };
    case 'ABERTA':
      return { texto: 'A disputar', classe: 'text-bg-success' };
    default:
      return { texto: status, classe: 'text-bg-light text-dark' };
  }
}

function JogoCard({ campanha }) {
  const { texto, classe } = statusInfo(campanha.status);
  const opcaoVencedora = campanha.opcoes?.find((opcao) => opcao.ehResultadoFinal);
  const temPlacar = campanha.placarTimeA !== null && campanha.placarTimeB !== null;

  return (
    <div className="col-md-6 col-xl-4">
      <div className="card card-shadow h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <small className="text-muted">{campanha.fase || 'Mata-mata'}</small>
            <span className={`badge ${classe}`}>{texto}</span>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <span className="fw-semibold">{campanha.timeA}</span>
            <span className="fs-4 fw-bold mx-2">
              {temPlacar ? `${campanha.placarTimeA} x ${campanha.placarTimeB}` : 'x'}
            </span>
            <span className="fw-semibold text-end">{campanha.timeB}</span>
          </div>

          {opcaoVencedora && (
            <div className="mt-3">
              <span className="badge text-bg-primary">
                Resultado: {getOpcaoLabel(opcaoVencedora, campanha)}
              </span>
            </div>
          )}

          {campanha.observacao && (
            <p className="small text-muted mb-0 mt-2">{campanha.observacao}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ChavePage() {
  const { showError } = useNotification();
  const [campanhas, setCampanhas] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await campanhaService.list();
        setCampanhas(data.data);
      } catch (error) {
        showError(getErrorMessage(error));
      }
    }
    load();
  }, [showError]);

  const encerrados = campanhas.filter((c) => c.status === 'APURADA');
  const emAndamento = campanhas.filter((c) => c.status === 'ENCERRADA');
  const aDisputar = campanhas.filter((c) => c.status === 'ABERTA');

  const Secao = ({ titulo, lista }) =>
    lista.length > 0 && (
      <div className="mb-4">
        <h5 className="mb-3">{titulo}</h5>
        <div className="row g-3">
          {lista.map((campanha) => (
            <JogoCard key={campanha.id} campanha={campanha} />
          ))}
        </div>
      </div>
    );

  return (
    <div>
      <h2>Mata-mata — Chave</h2>
      <p className="text-muted">
        Resultados e confrontos da fase eliminatória. Os jogos encerrados exibem o placar e o resultado apurado.
      </p>

      <Secao titulo="Jogos em andamento" lista={emAndamento} />
      <Secao titulo="Encerrados" lista={encerrados} />
      <Secao titulo="A disputar" lista={aDisputar} />

      {campanhas.length === 0 && <p className="text-muted">Nenhum confronto cadastrado.</p>}
    </div>
  );
}
