import {
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class Magi2Api implements ICredentialType {
  name = 'magi2Api';
  displayName = 'Magi 2 API';
  documentationUrl = 'https://muapi.ai/access-keys';
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: {
        password: true,
      },
      default: '',
      required: true,
    },
  ];
}
