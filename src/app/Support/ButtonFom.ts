import GetElement from "./GetElement";

export default class ButtonForm extends GetElement {
  constructor(id: string) {
    super(id)

  }

  public addOnClick(callback: () => void) {
    const element = this.element as HTMLElement;
    element.addEventListener('click', () => {
      callback()
    })
  }
  public removeOnClick() {
    const element = this.element as HTMLElement;
    element.removeEventListener('click', () => { })
  }
}
