import GetElement from "./GetElement";

export default class DivElement extends GetElement {
  constructor(protected id: string) {
    super(id)
    this.init()
  }
}
