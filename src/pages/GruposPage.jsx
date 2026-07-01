import { gruposCopa } from '../data/gruposCopa.js';

function GrupoCard({ grupo, selecoes }) {
  return (
    <div className="col-md-6 col-xl-4">
      <div className="card card-shadow h-100">
        <div className="card-header fw-bold" style={{ backgroundColor: '#003c4b', color: '#fff' }}>
          Grupo {grupo}
        </div>
        <div className="card-body p-0">
          <table className="table table-sm mb-0 align-middle">
            <thead>
              <tr>
                <th style={{ width: 40 }}>#</th>
                <th>Seleção</th>
                <th className="text-end">Pts</th>
              </tr>
            </thead>
            <tbody>
              {selecoes.map((selecao, index) => (
                <tr key={selecao.pais} className={index < 2 ? 'table-success' : ''}>
                  <td className="text-muted">{index + 1}º</td>
                  <td>
                    <span className="me-2">{selecao.bandeira}</span>
                    {selecao.pais}
                  </td>
                  <td className="text-end fw-semibold">{selecao.pontos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function GruposPage() {
  return (
    <div>
      <h2>Fase de grupos</h2>
      <p className="text-muted">
        Classificação final dos 12 grupos da Copa do Mundo 2026. As duas primeiras seleções de cada grupo
        (destacadas) avançaram ao mata-mata.
      </p>

      <div className="row g-4">
        {gruposCopa.map((grupo) => (
          <GrupoCard key={grupo.grupo} grupo={grupo.grupo} selecoes={grupo.selecoes} />
        ))}
      </div>
    </div>
  );
}
