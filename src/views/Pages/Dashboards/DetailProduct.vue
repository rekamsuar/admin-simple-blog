<script setup lang="ts">
import TableCard from '@/components/cards/TableCard.vue';
import DatatableClient from '@/components/datatables/DatatableClient.vue';
import apiClient from '@/service/ApiClientService';
import { onMounted, reactive, toRaw } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const state = reactive({
    columnsProduct: [
        { label: "Kode", name: "code", },
        { width: "20%", label: "Produk", name: "name" },
        { headerClass: "text-start", label: "Jumlah", name: "quantity" },
        { headerClass: "text-start", label: "Berat", name: "unitWeight" },
        { width: "20%", headerClass: "text-start", label: "Berat Total Produk", name: "weightTotal" },
        {
            width: "20%",
            headerClass: "text-start",
            label: "Harga /Produk",
            name: "unitPrice",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        {
            width: "20%",
            headerClass: "text-start",
            label: "Jumlah Harga",
            name: "sumPrice",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        {
            headerClass: "text-start",
            label: "Diskon",
            name: "discount",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        {
            width: "25%",
            headerClass: "text-start",
            label: "Total Harga",
            name: "priceTotal",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        { headerClass: "text-start", label: "Bonus", name: "bonus" },
    ],
    columnsDeliv: [
        { width: "18%", label: "Ekspedisi", name: "expedition", },
        { label: "Gudang", name: "warehouse" },
        {
            label: "Ongkos Kirim",
            name: "baseDeliveryFee",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        {
            label: "Total Ongkos Kirim",
            name: "sumDeliveryFee",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        {
            label: "Biaya Penanganan",
            name: "handlingFee",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        {
            label: "Diskon",
            name: "discount",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        {
            label: "Jumlah",
            name: "total",
            class: "text-start me-1",
            isCurrencyCustom: {
                name: "RP. "
            },
        },
        // { width: "70%", label: "Catatan Kurir", name: "notes" },
    ],
    data: [],
    deliv: [],
    formData: {},
    modalUpdate: false,
    checked: false,
});
const fetchData = async () => {
    await apiClient.get(`/orders/${route.params.id}`).then((res) => {
        state.data = res.data.products || [];
        state.deliv = res.data.delivery ? [res.data.delivery] : [];
    });
};

onMounted(() => {
    fetchData();
});

</script>

<template>
    <TableCard>
        <template #header>
            <h5 class="flex-grow-1 mb-0 text-muted text-uppercase">
                <i class="las las la-braille"></i> Checkout Data
            </h5>
            <div class="flex-shrink-0">
            </div>
        </template>
        <template #default>
            <DatatableClient :column="state.columnsProduct" class="text-uppercase"
                table_class="table table-hover table-bordered" :dataTable="state.data" :table_search="false"
                :table_pagination="false" :table_show="false" />
        </template>
    </TableCard>
    <TableCard>
        <template #header>
            <h5 class="flex-grow-1 mb-0 text-muted text-uppercase">
                <i class="las las la-braille"></i> Delivery
            </h5>
            <div class="flex-shrink-0">
            </div>
        </template>
        <template #default>
            <DatatableClient :column="state.columnsDeliv" class="text-uppercase"
                table_class="table table-hover table-bordered" :dataTable="state.deliv" :table_search="false"
                :table_pagination="false" :table_show="false" />
        </template>
    </TableCard>
</template>