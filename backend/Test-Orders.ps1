param(
    [string]$Writer = 'http://localhost:5000/graphql',
    [string]$Reader = $Writer
)
$ErrorActionPreference = 'Stop'
function Invoke-WashFlowQuery($Endpoint, $Query, $Variables = @{}) {
    $body = @{query=$Query; variables=$Variables} | ConvertTo-Json -Depth 5
    Invoke-RestMethod -Method Post -Uri $Endpoint -Body $body -ContentType 'application/json'
}

$mutation = 'mutation CreateOrder($input: CreateOrderInput!) { createOrder(input: $input) { id } }'
$order = @{ customerName = "Test $([guid]::NewGuid())"; service = 'Wash and fold'; itemCount = 0 }
$invalid = Invoke-WashFlowQuery $Writer $mutation @{input=$order}
if ($invalid.errors[0].extensions.code -ne 'INVALID_ORDER') { throw ($invalid | ConvertTo-Json -Depth 6) }
$order.itemCount = 3
$result = Invoke-WashFlowQuery $Writer $mutation @{input=$order}
$id = $result.data.createOrder.id
if (!$id) { throw ($result | ConvertTo-Json -Depth 6) }
$result = Invoke-WashFlowQuery $Reader 'query Read($id: UUID!) { order(id: $id) { id customerName service itemCount createdAtUtc } recentOrders { id } }' @{id=$id}
$row = $result.data.order
if ($result.errors -or $row.id -ne $id -or $row.customerName -ne $order.customerName -or
    $row.service -ne $order.service -or $row.itemCount -ne 3 -or !$row.createdAtUtc -or
    $result.data.recentOrders.id -notcontains $id) { throw ($result | ConvertTo-Json -Depth 6) }
"Verified validation, creation, lookup and recent orders for $id"
