import FormElement from "./FormElement";
type SelectOption = { value: string; text: string };
export default class SelectForm extends FormElement {

  constructor(protected id: string, options?: Array<SelectOption>) {
    super(id);
    if (options) {
      this.setOptions(options);
    }
  }

  public setOptions(options: Array<SelectOption>) {
    const select = this.element as HTMLSelectElement;
    if (select) {
      options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.value;
        optionElement.textContent = option.text;
        select.appendChild(optionElement);
      });
    }
  }

  public clearOptions() {
    const select = this.element as HTMLSelectElement;
    if (select) {
      while (select.firstChild) {
        select.removeChild(select.firstChild);
      }
    }
  }
}

