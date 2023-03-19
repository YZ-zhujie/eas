import {Field} from '../entity/field';
import {Apply} from '../entity/apply';
import {FieldRecord} from '../entity/field-record';


const MockFields = [
  {id: 1, fieldType: {id: 1, type: 'textbox'}, name: 'name', weight: 4},
  {id: 2, fieldType: {id: 2, type: 'textbox'}, name: 'username', weight: 3},
  {id: 3, fieldType: {id: 3, type: 'textbox'}, name: 'email', weight: 2},
  {id: 4, fieldType: {id: 4, type: 'textbox'}, name: 'jobNumber', weight: 1},
] as Field[];

const MockFieldRecords = [
  {id: 1, apply: {id: 1}, field: MockFields[0]},
  {id: 2, apply: {id: 1}, field: MockFields[1]},
  {id: 3, apply: {id: 1}, field: MockFields[2]},
  {id: 4, apply: {id: 1}, field: MockFields[3]},
] as FieldRecord<any>[];

export const MockApply = {
  id: 1, applyType: {id: 1, name: 'teacherAdd'}, status: 0, fieldRecords: MockFieldRecords
} as Apply;

