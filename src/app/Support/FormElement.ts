import GetElement from "./GetElement";

export default abstract class FormElement extends GetElement {


  public addOnChange(callback: (value: string) => void): void {
    if (this.element instanceof NodeList) {
      this.element.forEach((element) => {
        element.addEventListener('change', () => {
          if (element instanceof HTMLInputElement || element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) {
            callback(element.value);

          } else {
            throw new Error(`Elemento com name ${this.id} is not an input element`);
          }
        })
      })
    } else
      this.element.addEventListener('change', () => {
        if (this.element instanceof HTMLInputElement || this.element instanceof HTMLSelectElement || this.element instanceof HTMLTextAreaElement) {
          callback(this.element.value);

        } else {
          throw new Error(`Element with id ${this.id} is not an input element`);
        }

      });
  }

  public removeOnChange(callback?: (value: string) => void): void {

    if (this.element instanceof NodeList) {
      this.element.forEach((element) => {
        element.removeEventListener('change', () => { })
      })
    } else this.element.removeEventListener('change', () => {
      if (this.element instanceof HTMLInputElement || this.element instanceof HTMLSelectElement || this.element instanceof HTMLTextAreaElement) {
        if (callback) {
          callback(this.element.value);
        }
      } else {
        throw new Error(`Elemento com id ${this.id} não é um elemento input ou select`);
      }
    });
  }

  public getValue() {
    if (this.element instanceof HTMLInputElement || this.element instanceof HTMLSelectElement) {
      return this.element.value
    } else {
      throw new Error('Não é um elemento de formulário que contenha valor válido')
    }
  }

}
