class ModelObserver {
  constructor() {
    this.observers = [];
  }

  // Allow anyone to subscribe
  subscribe(observerFn) {
    this.observers.push(observerFn);
  }

  // Allow removing a subscriber
  unsubscribe(observerFn) {
    this.observers = this.observers.filter(fn => fn !== observerFn);
  }

  // Notify all subscribers about an event
  notify(eventData) {
    this.observers.forEach(fn => fn(eventData));
  }
}


const modelObserver = new ModelObserver();
const logAction = (data) => {
  console.log(`[Observer] ${data.model} ${data.action}`, data.details || '');
};

modelObserver.subscribe(logAction);
export default modelObserver;   