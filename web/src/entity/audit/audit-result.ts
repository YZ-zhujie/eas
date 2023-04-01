import {StatusEnum} from '../enum/statusEnum';

export type AuditResult = true | false;
export const AuditResult = {
  agree: {
    value: true,
    description: '同意'
  } as StatusEnum<AuditResult>,
  disagree: {
    value: false,
    description: '不同意'
  } as StatusEnum<AuditResult>
};
