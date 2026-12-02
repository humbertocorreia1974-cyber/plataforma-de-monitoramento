// jgnext:admin-data — gerado do prisma/schema.prisma. Não edite à mão: é recriado a cada geração.
export type FieldMeta = {
  name: string; label: string; kind: 'text' | 'int' | 'float' | 'decimal' | 'bool' | 'datetime' | 'json' | 'enum';
  optional: boolean; required: boolean; writable: boolean; hidden: boolean; long?: boolean; options?: string[];
  relation?: string; defaultBool?: boolean; defaultValue?: string;
};
export type ModelMeta = {
  name: string; delegate: string; label: string; idField: string; idKind: 'string' | 'int'; labelField: string;
  optionsOnly?: boolean; select: Record<string, true>; fields: FieldMeta[];
};
export const MODELS: Record<string, ModelMeta> = {
  "User": {
    "name": "User",
    "delegate": "user",
    "label": "Usuários",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "optionsOnly": true,
    "select": {
      "id": true,
      "name": true,
      "email": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "email",
        "label": "Email",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Project": {
    "name": "Project",
    "delegate": "project",
    "label": "Projetos",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "name": true,
      "ownerId": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "ownerId",
        "label": "Owner",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Client": {
    "name": "Client",
    "delegate": "client",
    "label": "Clients",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "name": true,
      "document": true,
      "contactName": true,
      "contactEmail": true,
      "contactPhone": true,
      "address": true,
      "city": true,
      "state": true,
      "zipCode": true,
      "status": true,
      "notes": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "document",
        "label": "Document",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "contactName",
        "label": "Contact name",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "contactEmail",
        "label": "Contact email",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "contactPhone",
        "label": "Contact phone",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "address",
        "label": "Address",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "city",
        "label": "City",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "state",
        "label": "State",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "zipCode",
        "label": "Zip code",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "ativo"
      },
      {
        "name": "notes",
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Site": {
    "name": "Site",
    "delegate": "site",
    "label": "Sites",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "clientId": true,
      "name": true,
      "code": true,
      "address": true,
      "city": true,
      "state": true,
      "zipCode": true,
      "latitude": true,
      "longitude": true,
      "timezone": true,
      "status": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "code",
        "label": "Code",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "address",
        "label": "Address",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "city",
        "label": "City",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "state",
        "label": "State",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "zipCode",
        "label": "Zip code",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "latitude",
        "label": "Latitude",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "longitude",
        "label": "Longitude",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "timezone",
        "label": "Timezone",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "America/Sao_Paulo"
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "ativo"
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "SiteOperator": {
    "name": "SiteOperator",
    "delegate": "siteOperator",
    "label": "Site operators",
    "idField": "id",
    "idKind": "string",
    "labelField": "siteId",
    "select": {
      "id": true,
      "siteId": true,
      "userId": true,
      "grantedAt": true,
      "grantedById": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "userId",
        "label": "User",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "grantedAt",
        "label": "Granted at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "grantedById",
        "label": "Granted by id",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      }
    ]
  },
  "Camera": {
    "name": "Camera",
    "delegate": "camera",
    "label": "Cameras",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "siteId": true,
      "name": true,
      "code": true,
      "manufacturer": true,
      "model": true,
      "serialNumber": true,
      "resolution": true,
      "status": true,
      "lastSeenAt": true,
      "lastLatencyMs": true,
      "healthStatus": true,
      "healthCheckedAt": true,
      "createdAt": true,
      "updatedAt": true,
      "inventoryItemId": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "code",
        "label": "Code",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "manufacturer",
        "label": "Manufacturer",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "model",
        "label": "Model",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "serialNumber",
        "label": "Serial number",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "resolution",
        "label": "Resolution",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "online"
      },
      {
        "name": "lastSeenAt",
        "label": "Last seen at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "lastLatencyMs",
        "label": "Last latency ms",
        "kind": "int",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "healthStatus",
        "label": "Health situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "unknown"
      },
      {
        "name": "healthCheckedAt",
        "label": "Health checked at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      },
      {
        "name": "inventoryItemId",
        "label": "Inventory item",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "InventoryItem"
      }
    ]
  },
  "Sensor": {
    "name": "Sensor",
    "delegate": "sensor",
    "label": "Sensors",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "siteId": true,
      "name": true,
      "type": true,
      "serialNumber": true,
      "status": true,
      "lastSeenAt": true,
      "metadata": true,
      "createdAt": true,
      "updatedAt": true,
      "inventoryItemId": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "type",
        "label": "Type",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "serialNumber",
        "label": "Serial number",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "online"
      },
      {
        "name": "lastSeenAt",
        "label": "Last seen at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "metadata",
        "label": "Metadata",
        "kind": "json",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      },
      {
        "name": "inventoryItemId",
        "label": "Inventory item",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "InventoryItem"
      }
    ]
  },
  "DetectionRule": {
    "name": "DetectionRule",
    "delegate": "detectionRule",
    "label": "Detection rules",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "cameraId": true,
      "name": true,
      "enabled": true,
      "zone": true,
      "scheduleStart": true,
      "scheduleEnd": true,
      "daysOfWeek": true,
      "sensitivity": true,
      "objectClasses": true,
      "minConfidence": true,
      "cooldownSeconds": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "cameraId",
        "label": "Camera",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Camera"
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "enabled",
        "label": "Enabled",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "zone",
        "label": "Zone",
        "kind": "json",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "scheduleStart",
        "label": "Schedule start",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "scheduleEnd",
        "label": "Schedule end",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "daysOfWeek",
        "label": "Days of week",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "sensitivity",
        "label": "Sensitivity",
        "kind": "float",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0.5"
      },
      {
        "name": "objectClasses",
        "label": "Object classes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "minConfidence",
        "label": "Min confidence",
        "kind": "float",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0.5"
      },
      {
        "name": "cooldownSeconds",
        "label": "Cooldown seconds",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "30"
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Event": {
    "name": "Event",
    "delegate": "event",
    "label": "Eventos",
    "idField": "id",
    "idKind": "string",
    "labelField": "siteId",
    "select": {
      "id": true,
      "siteId": true,
      "cameraId": true,
      "sensorId": true,
      "detectionRuleId": true,
      "occurredAt": true,
      "snapshotUrl": true,
      "motionScore": true,
      "aiLabel": true,
      "aiConfidence": true,
      "aiRaw": true,
      "status": true,
      "classification": true,
      "seenById": true,
      "seenAt": true,
      "classifiedById": true,
      "classifiedAt": true,
      "discardedById": true,
      "discardedAt": true,
      "discardReason": true,
      "incidentId": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "cameraId",
        "label": "Camera",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Camera"
      },
      {
        "name": "sensorId",
        "label": "Sensor",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Sensor"
      },
      {
        "name": "detectionRuleId",
        "label": "Detection rule",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "DetectionRule"
      },
      {
        "name": "occurredAt",
        "label": "Occurred at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "snapshotUrl",
        "label": "Snapshot url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "motionScore",
        "label": "Motion score",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "aiLabel",
        "label": "Ai label",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "aiConfidence",
        "label": "Ai confidence",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "aiRaw",
        "label": "Ai raw",
        "kind": "json",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "novo"
      },
      {
        "name": "classification",
        "label": "Classification",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "seenById",
        "label": "Seen by",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "seenAt",
        "label": "Seen at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "classifiedById",
        "label": "Classified by",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "classifiedAt",
        "label": "Classified at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "discardedById",
        "label": "Discarded by",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "discardedAt",
        "label": "Discarded at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "discardReason",
        "label": "Discard reason",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "incidentId",
        "label": "Incident",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Incident"
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Incident": {
    "name": "Incident",
    "delegate": "incident",
    "label": "Incidents",
    "idField": "id",
    "idKind": "string",
    "labelField": "title",
    "select": {
      "id": true,
      "clientId": true,
      "siteId": true,
      "cameraId": true,
      "title": true,
      "description": true,
      "severity": true,
      "status": true,
      "reportedById": true,
      "assignedToId": true,
      "snapshotUrl": true,
      "resolvedAt": true,
      "resolutionNotes": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "cameraId",
        "label": "Camera",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Camera"
      },
      {
        "name": "title",
        "label": "Title",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "severity",
        "label": "Severity",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "media"
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "aberto"
      },
      {
        "name": "reportedById",
        "label": "Reported by",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "assignedToId",
        "label": "Assigned to",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "snapshotUrl",
        "label": "Snapshot url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "resolvedAt",
        "label": "Resolved at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "resolutionNotes",
        "label": "Resolution notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Operator": {
    "name": "Operator",
    "delegate": "operator",
    "label": "Operators",
    "idField": "id",
    "idKind": "string",
    "labelField": "userId",
    "select": {
      "id": true,
      "userId": true,
      "shift": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "userId",
        "label": "User",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "shift",
        "label": "Shift",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Technician": {
    "name": "Technician",
    "delegate": "technician",
    "label": "Technicians",
    "idField": "id",
    "idKind": "string",
    "labelField": "userId",
    "select": {
      "id": true,
      "userId": true,
      "phone": true,
      "specialty": true,
      "region": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "userId",
        "label": "User",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "phone",
        "label": "Phone",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "specialty",
        "label": "Specialty",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "region",
        "label": "Region",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "ServiceOrder": {
    "name": "ServiceOrder",
    "delegate": "serviceOrder",
    "label": "Service orders",
    "idField": "id",
    "idKind": "string",
    "labelField": "title",
    "select": {
      "id": true,
      "code": true,
      "clientId": true,
      "siteId": true,
      "incidentId": true,
      "title": true,
      "description": true,
      "priority": true,
      "status": true,
      "technicianId": true,
      "createdById": true,
      "scheduledAt": true,
      "checkInAt": true,
      "checkInLat": true,
      "checkInLng": true,
      "checkOutAt": true,
      "completedAt": true,
      "photoBeforeUrl": true,
      "photoAfterUrl": true,
      "signatureUrl": true,
      "signatureName": true,
      "notes": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "code",
        "label": "Code",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "incidentId",
        "label": "Incident",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Incident"
      },
      {
        "name": "title",
        "label": "Title",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "priority",
        "label": "Priority",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "media"
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "aberta"
      },
      {
        "name": "technicianId",
        "label": "Technician",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Technician"
      },
      {
        "name": "createdById",
        "label": "Created by",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "scheduledAt",
        "label": "Scheduled at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "checkInAt",
        "label": "Check in at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "checkInLat",
        "label": "Check in lat",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "checkInLng",
        "label": "Check in lng",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "checkOutAt",
        "label": "Check out at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "completedAt",
        "label": "Completed at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "photoBeforeUrl",
        "label": "Photo before url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "photoAfterUrl",
        "label": "Photo after url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "signatureUrl",
        "label": "Signature url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "signatureName",
        "label": "Signature name",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "InventoryItem": {
    "name": "InventoryItem",
    "delegate": "inventoryItem",
    "label": "Inventory items",
    "idField": "id",
    "idKind": "string",
    "labelField": "serialNumber",
    "select": {
      "id": true,
      "serialNumber": true,
      "type": true,
      "manufacturer": true,
      "model": true,
      "status": true,
      "ownership": true,
      "clientId": true,
      "siteId": true,
      "cameraId": true,
      "sensorId": true,
      "installedAt": true,
      "removedAt": true,
      "purchaseDate": true,
      "purchaseCost": true,
      "warrantyExpiresAt": true,
      "notes": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "serialNumber",
        "label": "Serial number",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "type",
        "label": "Type",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "manufacturer",
        "label": "Manufacturer",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "model",
        "label": "Model",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "disponivel"
      },
      {
        "name": "ownership",
        "label": "Ownership",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "comodato"
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "cameraId",
        "label": "Camera",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Camera"
      },
      {
        "name": "sensorId",
        "label": "Sensor",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Sensor"
      },
      {
        "name": "installedAt",
        "label": "Installed at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "removedAt",
        "label": "Removed at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "purchaseDate",
        "label": "Purchase date",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "purchaseCost",
        "label": "Purchase cost",
        "kind": "decimal",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "warrantyExpiresAt",
        "label": "Warranty expires at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "InventoryItemAssignment": {
    "name": "InventoryItemAssignment",
    "delegate": "inventoryItemAssignment",
    "label": "Inventory item assignments",
    "idField": "id",
    "idKind": "string",
    "labelField": "inventoryItemId",
    "select": {
      "id": true,
      "inventoryItemId": true,
      "clientId": true,
      "siteId": true,
      "assignedAt": true,
      "unassignedAt": true,
      "reason": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "inventoryItemId",
        "label": "Inventory item",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "InventoryItem"
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "assignedAt",
        "label": "Assigned at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "unassignedAt",
        "label": "Unassigned at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "reason",
        "label": "Reason",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "InventoryItemMaintenance": {
    "name": "InventoryItemMaintenance",
    "delegate": "inventoryItemMaintenance",
    "label": "Inventory item maintenances",
    "idField": "id",
    "idKind": "string",
    "labelField": "description",
    "select": {
      "id": true,
      "inventoryItemId": true,
      "performedAt": true,
      "description": true,
      "cost": true,
      "performedById": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "inventoryItemId",
        "label": "Inventory item",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "InventoryItem"
      },
      {
        "name": "performedAt",
        "label": "Performed at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "cost",
        "label": "Cost",
        "kind": "decimal",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "performedById",
        "label": "Performed by",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Contract": {
    "name": "Contract",
    "delegate": "contract",
    "label": "Contracts",
    "idField": "id",
    "idKind": "string",
    "labelField": "title",
    "select": {
      "id": true,
      "code": true,
      "clientId": true,
      "siteId": true,
      "title": true,
      "description": true,
      "monthlyValue": true,
      "billingCycle": true,
      "startDate": true,
      "endDate": true,
      "status": true,
      "signedAt": true,
      "documentUrl": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "code",
        "label": "Code",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "siteId",
        "label": "Site",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Site"
      },
      {
        "name": "title",
        "label": "Title",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "monthlyValue",
        "label": "Monthly value",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "billingCycle",
        "label": "Billing cycle",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "mensal"
      },
      {
        "name": "startDate",
        "label": "Start date",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "endDate",
        "label": "End date",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "ativo"
      },
      {
        "name": "signedAt",
        "label": "Signed at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "documentUrl",
        "label": "Document url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Subscription": {
    "name": "Subscription",
    "delegate": "subscription",
    "label": "Subscriptions",
    "idField": "id",
    "idKind": "string",
    "labelField": "clientId",
    "select": {
      "id": true,
      "clientId": true,
      "contractId": true,
      "plan": true,
      "status": true,
      "monthlyValue": true,
      "sitesCount": true,
      "camerasCount": true,
      "currentPeriodStart": true,
      "currentPeriodEnd": true,
      "canceledAt": true,
      "stripeSubscriptionId": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "contractId",
        "label": "Contract",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Contract"
      },
      {
        "name": "plan",
        "label": "Plan",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "ativa"
      },
      {
        "name": "monthlyValue",
        "label": "Monthly value",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "sitesCount",
        "label": "Sites count",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "camerasCount",
        "label": "Cameras count",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "currentPeriodStart",
        "label": "Current period start",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "currentPeriodEnd",
        "label": "Current period end",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "canceledAt",
        "label": "Canceled at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "stripeSubscriptionId",
        "label": "Stripe subscription id",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  }
};
