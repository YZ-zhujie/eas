# angular11 - 15比较重要的更新信息

## angular 12
待更新
## angular 13
待更新
## angular 14

升级到angular14后， Reactive Forms启用严格类型检查。

[相关官方文档](https://angular.io/guide/typed-forms)

**以往的代码中, 若存在一个旧的、没有定义类型的 FormControl、FormGroup 类，更新后会被转换为 UntypedFormControl，UntypedFormGroup**

它其实相当与`FormControl<any>`、`FormGroup<any>`

例如，我们以前的代码是这样

```
const formControl = new FormControl(true);
formControl.setValue(100); // 没有报错
```

现在
```
const strictlyTypedControl = new FormControl<boolean>(true);
strictlyTypedControl.setValue(100); //会收到类型检查错误
```
```
const strictlyTypedControl = new FormControl(true);
strictlyTypedControl.setValue(100); //会收到类型检查错误
```
## angular 15
待更新
