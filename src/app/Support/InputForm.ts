import FormElement from "./FormElement";

export default class InputForm extends FormElement {

  constructor(protected id: string) {
    super(id);
  }


  public addOnInput(callback: (value: string) => void): void {

    if (this.element instanceof NodeList) {
      this.element.forEach((element) => {
        element.addEventListener('input', () => {
          if (this.element instanceof HTMLInputElement || this.element instanceof HTMLSelectElement || this.element instanceof HTMLTextAreaElement) {
            callback(this.element.value);

          } else {
            throw new Error(`Elemento com name ${this.id} is not an input element`);
          }
        })
      })
    } else this.element.addEventListener('input', () => {
      if (this.element instanceof HTMLInputElement) {
        callback(this.element.value);
      } else {
        throw new Error(`Element with id ${this.id} is not an input element`);
      }
    });
  }

  public removeOnInput(callback?: (value: string) => void): void {

    if (this.element instanceof NodeList) {
      this.element.forEach((element) => {
        element.removeEventListener('input', () => {

        })
      })
    } else this.element.removeEventListener('input', () => {
      if (this.element instanceof HTMLInputElement) {
        if (callback) {
          callback(this.element.value);
        }
      } else {
        throw new Error(`Element with id ${this.id} is not an input element`);
      }
    });
  }

  public addOnBlur(callback: (value: string) => void): void {

    if (this.element instanceof NodeList) {
      this.element.forEach((element) => {
        element.addEventListener('blur', () => {
          if (this.element instanceof HTMLInputElement || this.element instanceof HTMLSelectElement || this.element instanceof HTMLTextAreaElement) {
            callback(this.element.value);

          } else {
            throw new Error(`Elemento com name ${this.id} is not an input element`);
          }
        })
      })
    } else this.element.addEventListener('blur', () => {
      if (this.element instanceof HTMLInputElement) {
        callback(this.element.value);
      } else {
        throw new Error(`Element with id ${this.id} is not an input element`);
      }
    });
  }

  public removeOnBlur(callback?: (value: string) => void): void {
    if (this.element instanceof NodeList) {
      this.element.forEach((element) => {
        element.removeEventListener('blur', () => {
        })
      })
    } else this.element.removeEventListener('blur', () => {
      if (this.element instanceof HTMLInputElement) {
        if (callback) {
          callback(this.element.value);
        }
      } else {
        throw new Error(`Element with id ${this.id} is not an input element`);
      }
    });
  }

}
