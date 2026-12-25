export default abstract class GetElement {
  protected element: HTMLElement | NodeListOf<HTMLElement> = {} as HTMLElement | NodeListOf<HTMLElement>;
  constructor(protected id: string) {
    this.init();
  }
  protected getElementByID(): HTMLElement {
    const $element = document.getElementById(this.id.substring(1));

    if (!$element) {
      throw new Error(`Elemento com id ${this.id.substring(1)} não encontrado`);
    }
    return $element;
  }
  protected getElementByName(): NodeListOf<HTMLElement> {
    const $element = document.getElementsByName(this.id);
    if ($element.length === 0) {
      throw new Error(`Elemento com name ${this.id} não encontrado`);
    }
    return $element;
  }

  public removeClass(classe: string) {

    if (this.element instanceof HTMLElement) {
      this.element.classList.remove(classe)
    } else if (this.element instanceof NodeList) {
      this.element.forEach(element => element.classList.remove(classe))
    }
    return this.element
  }
  public addClass(classe: string) {
    if (this.element instanceof HTMLElement) {
      this.element.classList.add(classe)
    } else if (this.element instanceof NodeList) {
      this.element.forEach(element => element.classList.add(classe))
    }
  }

  protected init() {
    if (this.id.charAt(0) === '#') {
      this.element = this.getElementByID()
    } else {
      this.element = this.getElementByName();
    }

  }
}
