export interface FormData {
  nome: string
  posto: string
  om: string
  funcao: string
  prefixo: string
  placa: string
  numeroInfracao: string
  artigoCTB: string
  cidade: string
  data: string
  tipoInfracao: string
  relato: string
  tipoDefesa: "administrativa" | "tecnica" | "juridica"
}

function formatDate(data: string): string {
  if (!data) return ""
  const [ano, mes, dia] = data.split("-")
  return `${dia}/${mes}/${ano}`
}

function gerarDefesaAdministrativa(d: FormData): string {
  return `DEFESA ADMINISTRATIVA

Excelentíssimo(a) Senhor(a) Comandante da ${d.om},

${d.posto} ${d.nome}, ${d.funcao}, militar pertencente a ${d.om}, no uso de suas atribuições legais e amparado pelo ordenamento jurídico pátrio, vem, respeitosamente, à presença de Vossa Excelência, apresentar a presente DEFESA ADMINISTRATIVA, em face da Infração de Trânsito nº ${d.numeroInfracao}, lavrada em ${formatDate(d.data)}, na cidade de ${d.cidade}, pelos fatos e fundamentos a seguir expostos.

I - DOS FATOS

O requerente foi notificado acerca da Infração de Trânsito nº ${d.numeroInfracao}, referente ao artigo ${d.artigoCTB} do Código de Trânsito Brasileiro, classificada como "${d.tipoInfracao}", ocorrida na data de ${formatDate(d.data)}, na cidade de ${d.cidade}, conduzindo a viatura oficial de prefixo ${d.prefixo}, placa ${d.placa}.

${d.relato}

II - DO DIREITO

A presente defesa administrativa encontra amparo no princípio constitucional da ampla defesa e do contraditório, previstos no art. 5º, inciso LV, da Constituição Federal de 1988, bem como nas disposições do Código de Trânsito Brasileiro e na legislação administrativa militar aplicável à espécie.

Ressalta-se que o militar, no exercício de sua função, ao conduzir viatura oficial em serviço, goza de proteção especial, devendo a administração pública observar as circunstâncias peculiares que envolvem a atividade operacional.

III - DO PEDIDO

Ante o exposto, requer-se:

a) O recebimento e processamento da presente defesa administrativa;
b) A inspeção minuciosa dos fatos narrados, considerando as circunstâncias operacionais;
c) A análise criteriosa acerca da motivação e legalidade da infração lavrada;
d) Por fim, o acolhimento da presente defesa para julgar improcedente a penalidade aplicada.

Nestes termos, pede deferimento.

${d.cidade}, ${formatDate(d.data)}.

${d.posto}
${d.nome}
${d.funcao}
${d.om}`
}

function gerarDefesaTecnica(d: FormData): string {
  return `DEFESA TÉCNICA MILITAR

Ilustríssimo(a) Senhor(a) Comandante da ${d.om},

${d.posto} ${d.nome}, ${d.funcao}, lotado(a) na ${d.om}, vem, respeitosamente, com fundamento nas disposições do Código de Trânsito Brasileiro (Lei nº 9.503/97) e nos preceitos regulamentares militares, apresentar DEFESA TÉCNICA MILITAR em face da Notificação de Infração nº ${d.numeroInfracao}, lavrada em ${formatDate(d.data)}, na cidade de ${d.cidade}.

I - DA OCORRÊNCIA OPERACIONAL

A infração em tela foi lavrada em desfavor do militar requerente, que no momento dos fatos conduzia a viatura oficial identificada pelo prefixo ${d.prefixo}, placa ${d.placa}, no exercício de sua função de ${d.funcao}.

Infração: ${d.tipoInfracao}
Artigo: ${d.artigoCTB}
Data: ${formatDate(d.data)}
Local: ${d.cidade}

II - DA ANÁLISE TÉCNICA

${d.relato}

Do ponto de vista técnico-operacional, as circunstâncias descritas demonstram que a conduta do militar requerente esteve em conformidade com os procedimentos operacionais padrão (POP) estabelecidos pela corporação. As peculiaridades da atividade militar, incluindo situações de emergência, deslocamento tático e prioridade de atendimento, devem ser consideradas para a correta interpretação dos fatos.

III - DOS FUNDAMENTOS

A legislação de trânsito prevê exceções para veículos oficiais em serviço de urgência, conforme disposto no art. 29, inciso VII, do CTB. O militar, ao conduzir viatura oficial em atividade operacional, pode estar sujeito a condições especiais de tráfego que justifiquem a conduta registrada.

IV - DO REQUERIMENTO

Ante o exposto, requer-se:

a) O acolhimento integral da presente defesa técnica;
b) A desconsideração dos efeitos da infração, com o consequente arquivamento do processo administrativo;
c) A produção de prova documental complementar, se necessário.

Termos em que, pede deferimento.

${d.cidade}, ${formatDate(d.data)}.

${d.posto}
${d.nome}
${d.funcao}
${d.om}`
}

function gerarDefesaJuridica(d: FormData): string {
  return `DEFESA JURÍDICA AVANÇADA

Excelentíssimo(a) Senhor(a) Juiz(a) de Direito da Auditoria Militar / Comandante da ${d.om},

${d.posto} ${d.nome}, brasileiro(a), ${d.funcao}, matrícula militar vinculada à ${d.om}, portador(a) do documento de identificação militar, residente e domiciliado(a) na jurisdição desta autoridade, por intermédio de seus advogados constituídos, vem, respeitosamente, à presença de Vossa Excelência, com fulcro no art. 5º, incisos LIV e LV, da Constituição Federal, c/c Lei nº 9.503/97 (CTB) e legislação administrativa militar correlata, apresentar

DEFESA JURÍDICA AVANÇADA

em face da penalidade decorrente da Infração de Trânsito nº ${d.numeroInfracao}, lavrada em ${formatDate(d.data)}, na cidade de ${d.cidade}, pelos motivos de fato e de direito a seguir aduzidos.

I - DOS FATOS

O requerente foi autuado pela suposta prática da infração descrita no art. ${d.artigoCTB} do Código de Trânsito Brasileiro, classificada como "${d.tipoInfracao}", quando, no exercício regular de sua função militar, conduzia a viatura oficial de prefixo ${d.prefixo}, placa ${d.placa}, na cidade de ${d.cidade}.

Ocorre que, conforme se demonstrará, a autuação não considerou as circunstâncias especiais que envolvem a atividade militar, bem como os princípios constitucionais que regem a administração pública.

II - DO MÉRITO

${d.relato}

III - DO DIREITO

1. DA VIOLAÇÃO AOS PRINCÍPIOS CONSTITUCIONAIS DA AMPLA DEFESA E DO CONTRADITÓRIO

A Constituição Federal, em seu art. 5º, LV, assegura aos litigantes, em processo administrativo, o contraditório e a ampla defesa, com os meios e recursos a ela inerentes. A inobservância de tais garantias macula de nulidade o procedimento administrativo.

2. DA ATIPICIDADE DA CONDUTA

A conduta do militar requerente, analisada sob o prisma da tipicidade estrita que rege o direito administrativo sancionador, não se amolda perfeitamente ao tipo descrito no art. ${d.artigoCTB} do CTB, considerando as circunstâncias excepcionais do serviço militar.

3. DA EXCLUDENTE DE RESPONSABILIDADE

O exercício regular de direito e o cumprimento do dever legal, previstos no art. 23 do Código Penal Brasileiro, aplicáveis subsidiariamente ao direito administrativo militar, excluem a ilicitude da conduta do agente.

4. DA PROPORCIONALIDADE E RAZOABILIDADE

A sanção aplicada revela-se desproporcional à conduta praticada, violando o princípio da proporcionalidade, que exige adequação entre os meios empregados e os fins almejados pela administração pública.

IV - DOS PEDIDOS

Ante o exposto, requer-se:

a) O recebimento e processamento da presente defesa;
b) Seja declarada a nulidade do auto de infração, por violação aos princípios constitucionais;
c) Subsidiariamente, seja reconhecida a atipicidade da conduta ou excludente de responsabilidade;
d) Aplica-se o princípio da proporcionalidade para reduzir ou afastar a penalidade;
e) A condenação da administração ao arquivamento definitivo do processo.

Nestes termos, pede e espera deferimento.

${d.cidade}, ${formatDate(d.data)}.

${d.posto}
${d.nome}
${d.funcao}
${d.om}

ADVOGADO CONSTITUÍDO
OAB/XX nº XXXXX`
}

export function generateDefense(data: FormData): string {
  switch (data.tipoDefesa) {
    case "administrativa":
      return gerarDefesaAdministrativa(data)
    case "tecnica":
      return gerarDefesaTecnica(data)
    case "juridica":
      return gerarDefesaJuridica(data)
  }
}
