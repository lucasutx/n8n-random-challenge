import {
    IExecuteFunctions,
    INodeExecutionData,
    INodeType,
    INodeTypeDescription,
    NodeApiError,
    IHttpRequestOptions,
    JsonObject,
    NodeConnectionType,
} from 'n8n-workflow';

export class Random implements INodeType {
    description: INodeTypeDescription = {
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
        inputs: [NodeConnectionType.Main],
        outputs: [NodeConnectionType.Main],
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

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        const itens = this.getInputData();
        const dadosDeRetorno: INodeExecutionData[] = [];

        for (let i = 0; i < itens.length; i++) {
            try {
                const min = this.getNodeParameter('min', i, 0) as number;
                const max = this.getNodeParameter('max', i, 0) as number;

                const apiUrl = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

                const options: IHttpRequestOptions = {
                    method: 'GET',
                    url: apiUrl,
                    encoding: 'text',
                };

                const response = await this.helpers.httpRequest(options);
                
                
                const numeroAleatorio = parseInt(response as string, 10);

                dadosDeRetorno.push({
                    json: { 
                        
                        numeroAleatorio 
                    },
                });
            } catch (error) {
                if (this.continueOnFail()) {
                    dadosDeRetorno.push({
                        json: { 
                            
                            erro: (error as Error).message 
                        },
                        pairedItem: i,
                    });
                    continue;
                }
                throw new NodeApiError(this.getNode(), error as JsonObject);
            }
        }

        return this.prepareOutputData(dadosDeRetorno);
    }
}