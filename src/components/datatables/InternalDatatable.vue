<script setup>
import { onMounted, ref } from 'vue';
import ServerSide from './partials/ServerSide.vue';
import { formatDate } from '@/utils/formatDate';
import { statusOrder } from '@/utils/badgeStatus';

const dataTableRef = ref(null);
const filters = ref({
    search: null,
});
const internal = ref([]);
const columns = ref([
    {
        width: "35%",
        label: "Nama Customer",
        name: "customer.name",
        class: "text-uppercase fw-semibold",
        routeName: "internal.detail",
        params: "id",
        sortable: true,
        filterable: true,
    },
    {
        width: "17%",
        label: "Nomor HP",
        name: "customer.whatsapp",
        class: "text-uppercase",
        sortable: true,
        filterable: true,
    },
    {
        width: "15%",
        label: "Tanggal",
        name: "createdAt",
        class: "text-uppercase",
        sortable: true,
        filterable: true,
        customRender: (row) => row.paymentMethod?.toUpperCase() === 'TRANSFER' ? row.validatedAt : row.createdAt,
    },
    {

        label: "Ekspedisi",
        name: "delivery.expedition",
        class: "text-success me-1 text-uppercase",
        sortable: true,
        filterable: true,
    },
    {
        label: "Gudang",
        name: "delivery.warehouse",
        class: "text-success text-start me-1 text-uppercase",
        sortable: true,
        filterable: true,
    },
    {
        label: "Status",
        name: "status",
        class: "badge badge-gradient-warning text-uppercase fs-6",
        sortable: true,
        filterable: true,
    },
    {
        label: "Metode",
        name: "paymentMethod",
        class: "badge badge-gradient-warning text-uppercase fs-6",
        sortable: true,
        filterable: true,
    },
]);
const fetchTableData = async () => {
    if (dataTableRef.value) {
        await dataTableRef.value.fetch();
    }
};

onMounted(() => {
    fetchTableData();
});
</script>
<template>
    <ServerSide :columns="columns" :filters="filters" :table-data="internal" fetch-route="/orders/internal"
        ref="dataTableRef" :with-search="false">
        <template #tableBody="{ rows }">
            <tr v-for="row in rows" :key="row.id">
                <td v-for="column in columns.filter((col) => !col.hidden)" :key="column.name">
                    <div v-if="column.name == 'customer.name'" :class="column.class">
                        <router-link :to="{
                            name: column.routeName,
                            params: { id: row[column.params] },
                        }">
                            <i class="me-1 ri-user-line text-success"></i>
                            {{ row.customer?.name }}</router-link>
                    </div>
                    <div v-else-if="column.name === 'customer.whatsapp'" :class="column.class">
                        {{ row.customer?.whatsapp || "-" }}
                    </div>
                    <div v-else-if="column.name === 'createdAt'" :class="column.class">
                        {{ row.paymentMethod?.toUpperCase() === 'TRANSFER'
                            ? (row.validatedAt ? formatDate(row.validatedAt) : "")
                            : (row.createdAt ? formatDate(row.createdAt) : "") }}
                    </div>
                    <div v-else-if="column.name === 'delivery.expedition'" :class="column.class">
                        {{ row.delivery?.expedition || "-" }}
                    </div>
                    <div v-else-if="column.name === 'delivery.warehouse'" :class="column.class">
                        {{ row.delivery?.warehouse || "-" }}
                    </div>
                    <div v-else-if="column.name === 'status'">
                        <span :class="['badge',
                            `badge bg-${statusOrder(row.status?.toUpperCase())}-subtle 
                        text-${statusOrder(row.status?.toUpperCase())}`,
                            'text-uppercase', 'fs-7']">{{ row[column.name] }}</span>
                    </div>
                    <div v-else-if="column.name === 'paymentMethod'"
                        :class="['badge', row.paymentMethod?.toUpperCase() === 'COD' ? 'badge-gradient-warning' : 'badge-gradient-info', 'text-uppercase', 'fs-7']">
                        {{ row[column.name] || "-" }}
                    </div>
                </td>
            </tr>
        </template>
    </ServerSide>
</template>