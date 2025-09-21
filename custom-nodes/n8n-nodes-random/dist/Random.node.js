"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class Random {
    constructor() {
        this.description = {
            // interface do usuário (UI)
            displayName: 'Random',
            name: 'customRandom',
            icon: 'file:../assets/random.svg',
            group: ['auxiliares'],
            version: 1,
            description: 'Gera um número verdadeiramente aleatório usando a API do Random.org',
            defaults: {
                name: 'Gerador Aleatório',
            },
            inputs: ["main" /* NodeConnectionType.Main */],
            outputs: ["main" /* NodeConnectionType.Main */],
            properties: [
                {
                    displayName: 'Valor Mínimo',
                    name: 'min',
                    type: 'number',
                    default: 1,
                    required: true,
                    description: 'O menor número possível que pode ser gerado (inclusivo)',
                },
                {
                    displayName: 'Valor Máximo',
                    name: 'max',
                    type: 'number',
                    default: 100,
                    required: true,
                    description: 'O maior número possível que pode ser gerado (inclusivo)',
                },
            ],
        };
    }
    async execute() {
        const itens = this.getInputData();
        const dadosDeRetorno = [];
        for (let i = 0; i < itens.length; i++) {
            try {
                const min = this.getNodeParameter('min', i, 0);
                const max = this.getNodeParameter('max', i, 0);
                const apiUrl = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;
                const options = {
                    method: 'GET',
                    url: apiUrl,
                    encoding: 'text',
                };
                const response = await this.helpers.httpRequest(options);
                const numeroAleatorio = parseInt(response, 10);
                dadosDeRetorno.push({
                    json: {
                        numeroAleatorio
                    },
                });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    dadosDeRetorno.push({
                        json: {
                            erro: error.message
                        },
                        pairedItem: i,
                    });
                    continue;
                }
                throw new n8n_workflow_1.NodeApiError(this.getNode(), error);
            }
        }
        return this.prepareOutputData(dadosDeRetorno);
    }
}
exports.Random = Random;
