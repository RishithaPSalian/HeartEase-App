import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config()

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

console.log('🚨 Listening for new alerts...')

supabase
  .channel('realtime:alerts')
  .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'alerts' }, payload => {
    const { device_id, latitude, longitude } = payload.new
    console.log(`🚑 ALERT from ${device_id}`)
    console.log(`🗺️ Location: https://www.google.com/maps?q=${latitude},${longitude}`)
  })
  .subscribe()
