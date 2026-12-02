<script setup lang="ts">
import { Headphones, ChevronRight } from 'lucide-vue-next'
import { BEKASKU_CENTER_MSG_ORDER_QUESTION } from '~/utils/constants'
import { useHelpChatStore } from '~/stores/helpChat'

const props = defineProps<{
  invoiceNo?: string
  statusText?: string
  transactionId?: string
}>()

const helpChatStore = useHelpChatStore()

function handleOpenSupport() {
  const refTitle = props.invoiceNo?.trim() || (props.transactionId ? `Pesanan #${props.transactionId}` : 'Pertanyaan Pesanan')
  const statusLabel = props.statusText?.trim() || 'Pesanan'
  const templateMsg = props.invoiceNo?.trim()
    ? `Halo Tim Bekasku Center, saya butuh bantuan terkait ${refTitle} (Status: ${statusLabel}):\n\nKendala yang saya alami:\n`
    : BEKASKU_CENTER_MSG_ORDER_QUESTION

  helpChatStore.openHelpChat({
    topic: 'transaction',
    referenceId: props.transactionId || props.invoiceNo,
    referenceTitle: refTitle,
    initialMessage: templateMsg,
  })
}
</script>

<template>
  <button
    type="button"
    class="w-full text-left bg-white rounded-2xl border border-border/80 p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer hover:border-primary/50 transition-colors shadow-2xs"
    @click="handleOpenSupport"
  >
    <div class="flex items-center gap-2.5 min-w-0">
      <Headphones class="w-4 h-4 text-primary shrink-0" />
      <span class="font-outfit font-medium text-xs text-primary leading-snug">
        Punya pertanyaan seputar pesanan ini? Hubungi BekasKu Center
      </span>
    </div>
    <ChevronRight class="w-4 h-4 text-primary shrink-0" />
  </button>
</template>

