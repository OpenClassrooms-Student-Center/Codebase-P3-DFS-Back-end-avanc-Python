// Simulated inventory, shaped like the JSON of GET /api/equipment/.
const SIMULATED_EQUIPMENT = [
    { id: 1, name: 'Dell Latitude 7450', category: 'Ordinateur portable', is_available: true, borrower_first_name: '', borrower_last_name: '', borrowed_at: null, returned_at: '2026-11-18T16:42:00+01:00' },
    { id: 2, name: 'LG UltraFine 27"', category: 'Écran', is_available: true, borrower_first_name: '', borrower_last_name: '', borrowed_at: null, returned_at: null },
    { id: 3, name: 'Logitech MX Keys', category: 'Clavier', is_available: true, borrower_first_name: '', borrower_last_name: '', borrowed_at: null, returned_at: '2026-12-02T09:15:00+01:00' },
    { id: 4, name: 'Jabra Evolve2 65', category: 'Casque', is_available: true, borrower_first_name: '', borrower_last_name: '', borrowed_at: null, returned_at: null },
];

const now = () => new Date().toISOString();

function find(id) {
    const item = SIMULATED_EQUIPMENT.find(item => item.id === id);
    if (!item) throw new Error('notFound');
    return item;
}

// Data access of the interface: the rest of the script reads and changes the inventory only through this object.
//
// Exercise 2: replace the simulated data with HTTP calls to the REST API.
//   list()                           GET /api/equipment/, resolves to the array of equipment
//   borrow(id, firstName, lastName)  PUT /api/equipment/<id>/borrow/ with the body { first_name, last_name }
//   return(id)                       PUT /api/equipment/<id>/return/
// Send the CSRF token of the form (the csrfmiddlewaretoken field) in the X-CSRFToken header of each PUT request.
// When the API refuses an operation, throw new Error('refused') for a transition it rejects
// and new Error('notFound') for a 404.
export const equipmentApi = {
    async list() {
        return SIMULATED_EQUIPMENT;
    },

    async borrow(id, firstName, lastName) {
        const item = find(id);
        if (!item.is_available) throw new Error('refused');
        Object.assign(item, { is_available: false, borrower_first_name: firstName, borrower_last_name: lastName, borrowed_at: now() });
    },

    async return(id) {
        const item = find(id);
        if (item.is_available) throw new Error('refused');
        Object.assign(item, { is_available: true, borrower_first_name: '', borrower_last_name: '', borrowed_at: null, returned_at: now() });
    },
};
