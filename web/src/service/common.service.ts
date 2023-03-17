import { Injectable } from '@angular/core';
import swal, {SweetAlertResult} from 'sweetalert2';
import {User} from '../entity/user';
import {FormInfo} from '../entity/form-info';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor() { }

  static convertUserToFormInfos(user: User): FormInfo<any>[] {
    const formInfos: FormInfo<any>[] = [
      // 设置姓名
      new FormInfo<any>({
        value: user.name,
        key: 'name',
        controlType: 'textbox',
        type: 'text',
        label: '姓名',
      }),
      new FormInfo<any>({
        value: user.username,
        key: 'username',
        controlType: 'textbox',
        type: 'text',
        label: '用户名',
      }),
      new FormInfo<any>({
        value: user.email,
        key: 'email',
        controlType: 'textbox',
        type: 'email',
        label: '邮箱',
      })
    ];
    return formInfos;
  }

  /*
  * 操作失败提示框
  * @param callback  回调
  * @param description  描述
  * @param title  标题
  */
  error(callback?: () => void, description: string = '', title: string = '操作失败'): void {
    swal.fire({
      titleText: title,
      text: description,
      icon: 'error',
      background: '#F7F8FA',
      allowOutsideClick: false,
      confirmButtonText: '确定',
      confirmButtonColor: '#007BFF',
      showCancelButton: false
    }).then((result: SweetAlertResult) => {
      if (result.value) {
        // 执行回调
        if (callback) {
          callback();
        }
      }
    });
  }

  /**
   * 操作成功提示框
   * @param callback    回调
   * @param description 描述
   * @param title       标题
   * @param options     选项
   */
  success(callback?: () => void, description: string = '', title: string = '操作成功', option = {confirmButtonText: '确定'}): void {
    swal.fire({
      titleText: title,
      text: description,
      icon: 'success',
      background: '#F7F8FA',
      allowOutsideClick: false,
      confirmButtonText: option.confirmButtonText,
      confirmButtonColor: '#007BFF',
      showCancelButton: false
    }).then((result: SweetAlertResult) => {
      if (result.value) {
        // 执行回调
        if (callback) {
          callback();
        }
      }
    });
  }
}
