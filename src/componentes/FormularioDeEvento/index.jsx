import './formulario-de-evento.style.css';
import { CampoDeEntrada } from '../CampoDeEntrada';
import { CampoDeFormulario } from '../CampoDeFormulario';
import { Label } from '../Label';
import { TituloFormulario } from '../TituloFormulario';
import { Botao } from '../Botao';
import { ListaSuspensa } from '../ListaSuspensa';

export function FormularioDeEvento({ temas, aoSubmeter }) {
  function aoFormeSubmetido(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    console.log('ops, ta na hora de criar um novo evento!', formData);

    const evento = {
      capa: formData.get('capa'),
      tema: temas.find((item) => item.id === Number(formData.get('tema'))),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento'),
    };

    aoSubmeter(evento);
  }

  return (
    <form className="form-evento" onSubmit={aoFormeSubmetido}>
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>

      <div className="campos">
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">Qual o nome do evento?</Label>
          <CampoDeEntrada
            type="text"
            id="nomeEvento"
            name="nomeEvento"
            placeholder="Summer dev hits"
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="capa">Qual o endereço da imagem de capa?</Label>
          <CampoDeEntrada type="text" id="capa" name="capa" placeholder="http://..." />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="dataEvento">Data do Evento</Label>
          <CampoDeEntrada type="date" id="dataEvento" name="dataEvento" />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="tema">Tema do evento</Label>
          <ListaSuspensa id="tema" name="tema" itens={temas} />
        </CampoDeFormulario>
      </div>

      <div className="acoes">
        <Botao>Criar evento</Botao>
      </div>
    </form>
  );
}
