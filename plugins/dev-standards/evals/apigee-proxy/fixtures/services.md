# Services and their callers

| Service | Operations | Called by |
|---|---|---|
| order-service | List, read, create and cancel orders | Browser front end; two other applications of the company |
| order-service workflow | Start, advance and query fulfilment workflow instances | order-service only |
| warehouse-adapter | Push stock reservations to the warehouse system | order-service only |
| invoice-service | Produce and store invoices | order-service only |
| shipping-callback | Receive shipment status updates | An external carrier |
