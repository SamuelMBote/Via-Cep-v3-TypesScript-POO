import SearchFormController from "./Controllers/SearchFormController";
import IBGEClientService from "./Services/IBGEClientService";
import LocalStorageService from "./Services/LocalStorageService";
import ViaCepClientService from "./Services/ViaCepClientService";

export default class App {
  constructor() {
    this.preventFormReload();
    this.run();
  }

  private preventFormReload(): void {
    const formIds = ['formSearchByAddress', 'formSearchByCEP'];

    formIds.forEach((formId) => {
      document.getElementById(formId)?.addEventListener('submit', (event) => {
        event.preventDefault();
      });
    });
  }

  public async run(): Promise<void> {
    new SearchFormController(new IBGEClientService(new LocalStorageService()), new ViaCepClientService(new LocalStorageService()), new LocalStorageService());

  }
}

